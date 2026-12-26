import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { after, before, beforeEach, test } from "node:test";
import { RAIZ, TELAS, abrirNavegador, subirSite } from "./apoio.mjs";
import { subirNotionFalso } from "./notion-falso.mjs";

let notion, site;
let proximoIp = 1;
before(async () => {
  notion = await subirNotionFalso(5220);
  site = await subirSite({ porta: 5221, env: notion.env });
});
after(async () => {
  await site?.parar();
  await notion?.parar();
});
beforeEach(() => {
  notion.estado.modo = "completo";
  notion.estado.criadas.length = 0;
});

async function enviar(corpo, ip = `10.0.0.${proximoIp++}`) {
  const r = await fetch(`${site.url}/api/sugerir-pauta`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-real-ip": ip },
    body: typeof corpo === "string" ? corpo : JSON.stringify(corpo),
  });
  return { status: r.status, corpo: await r.json() };
}

test("pauta no tamanho máximo é gravada por inteiro", async () => {
  const texto = "ã".repeat(1500);
  const r = await enviar({ tipo: "pauta", bairro: "Residencial Orminda Bottura Benassi", texto });
  assert.equal(r.status, 200);
  const { properties } = notion.estado.criadas[0];
  assert.ok(properties.Mensagem.rich_text[0].text.content.includes(texto));
  assert.equal(properties.Bairro.select.name, "Residencial Orminda Bottura Benassi");
});

test("livro no tamanho máximo é gravado", async () => {
  const r = await enviar({ tipo: "livro", livro: "l".repeat(200), autor: "a".repeat(120) });
  assert.equal(r.status, 200);
  assert.equal(notion.estado.criadas.length, 1);
});

test("sem coluna de mensagem, o relato vai no corpo da página", async () => {
  const { Mensagem, ...resto } = notion.estado.colunas;
  notion.estado.colunas = resto;
  const r = await enviar({ tipo: "pauta", texto: "relato sem coluna" });
  notion.estado.colunas = { ...resto, Mensagem };
  assert.equal(r.status, 200);
  assert.match(JSON.stringify(notion.estado.criadas[0].children), /relato sem coluna/);
});

const INVALIDOS = {
  "JSON quebrado": "{",
  "corpo vazio": "",
  nulo: "null",
  lista: "[]",
  "tipo ausente": { texto: "a" },
  "tipo desconhecido": { tipo: "outro", texto: "a" },
  "pauta sem texto": { tipo: "pauta", livro: "a" },
  "livro sem título": { tipo: "livro", texto: "a" },
  "texto só com espaços": { tipo: "pauta", texto: "   " },
  "texto numérico": { tipo: "pauta", texto: 123 },
  "texto em objeto": { tipo: "pauta", texto: { a: 1 } },
  "bairro numérico": { tipo: "pauta", texto: "a", bairro: 5 },
  "bairro fora da lista": { tipo: "pauta", texto: "a", bairro: "Atlântida" },
  "autor numérico": { tipo: "livro", livro: "a", autor: 5 },
  "texto longo": { tipo: "pauta", texto: "a".repeat(1501) },
  "livro longo": { tipo: "livro", livro: "a".repeat(201) },
  "autor longo": { tipo: "livro", livro: "a", autor: "a".repeat(121) },
  "corpo enorme": { tipo: "pauta", texto: "a".repeat(100_000) },
};
for (const [nome, corpo] of Object.entries(INVALIDOS)) {
  test(`entrada inválida recebe 400: ${nome}`, async () => {
    const r = await enviar(corpo);
    assert.equal(r.status, 400);
    assert.ok(r.corpo.error.length > 10);
    assert.equal(notion.estado.criadas.length, 0);
  });
}

test("o 11º envio do mesmo IP recebe 429; outro IP continua livre", async () => {
  const valido = { tipo: "pauta", texto: "teste" };
  for (let i = 0; i < 10; i++) assert.equal((await enviar(valido, "10.9.9.9")).status, 200);
  assert.equal((await enviar(valido, "10.9.9.9")).status, 429);
  assert.equal((await enviar(valido, "10.9.9.8")).status, 200);
});

test("falha do Notion recebe 503 e nada é gravado em arquivo", async () => {
  notion.estado.modo = "falha";
  const r = await enviar({ tipo: "pauta", texto: "teste" });
  assert.equal(r.status, 503);
  assert.match(r.corpo.error, /NÃO foi salva/);
  assert.ok(!existsSync(path.join(RAIZ, "data")));
});

test("Notion não configurado recebe 503", async () => {
  const semNotion = await subirSite({ porta: 5222 });
  try {
    const r = await fetch(`${semNotion.url}/api/sugerir-pauta`, {
      method: "POST",
      body: JSON.stringify({ tipo: "livro", livro: "teste" }),
    });
    assert.equal(r.status, 503);
  } finally {
    await semNotion.parar();
  }
});

for (const tela of TELAS) {
  test(`o texto continua no formulário quando o envio falha, em ${tela.width} px`, async () => {
    const navegador = await abrirNavegador();
    try {
      const pagina = await navegador.newPage({
        viewport: tela,
        extraHTTPHeaders: { "x-real-ip": `10.1.0.${proximoIp++}` },
      });
      await pagina.goto(site.url);
      const abrir = async () => {
        await pagina.getByRole("button", { name: "Grupo do WhatsApp" }).click();
        await pagina.getByRole("dialog").getByRole("button", { name: "Sugerir Pauta" }).click();
      };
      const relato = pagina.getByLabel("O que está acontecendo?");
      const bairro = pagina.getByLabel("Seu Bairro");
      const botao = pagina.getByRole("button", { name: "Registrar Pauta" });

      notion.estado.modo = "falha";
      await abrir();
      await relato.fill("ponto sem cobertura");
      await bairro.selectOption("Centro");
      await botao.click();
      const erro = pagina.getByRole("dialog").getByRole("alert");
      await erro.waitFor();
      assert.match(await erro.innerText(), /NÃO foi salva/);
      if (process.env.TESTE_CAPTURAS) {
        await pagina.screenshot({ path: path.join(process.env.TESTE_CAPTURAS, `erro-${tela.width}.png`) });
      }

      await pagina.keyboard.press("Escape");
      await abrir();
      assert.equal(await relato.inputValue(), "ponto sem cobertura");
      assert.equal(await bairro.inputValue(), "Centro");

      notion.estado.modo = "completo";
      await botao.click();
      await pagina.getByText("Pauta Recebida").waitFor();
      assert.equal(notion.estado.criadas.length, 1);
    } finally {
      await navegador.close();
    }
  });
}

test("os logs não repetem bairro, relato, livro nem autor", async () => {
  const marca = "MARCASECRETA";
  const pauta = { tipo: "pauta", bairro: "Vivelândia", texto: `${marca} relato` };
  const livro = { tipo: "livro", livro: `${marca} obra`, autor: `${marca} autora` };
  for (const [modo, status] of [["completo", 200], ["recusa", 503], ["falha", 503]]) {
    notion.estado.modo = modo;
    assert.equal((await enviar(pauta)).status, status);
    assert.equal((await enviar(livro)).status, status);
  }
  assert.equal((await enviar(`{"texto": "${marca}`)).status, 400);
  assert.equal((await enviar({ ...pauta, bairro: marca })).status, 400);

  const saida = site.saida();
  assert.match(saida, /Nova sugestão gravada/);
  assert.match(saida, /validation_error/);
  assert.ok(!saida.includes(marca));
  assert.ok(!saida.includes("Vivelândia"));
});

for (const tela of TELAS) {
  test(`aviso de privacidade antes do botão, que é alcançável em ${tela.width} px`, async () => {
    const navegador = await abrirNavegador();
    try {
      const pagina = await navegador.newPage({ viewport: tela });
      await pagina.goto(site.url);
      await pagina.getByRole("button", { name: "Grupo do WhatsApp" }).click();
      const modal = pagina.getByRole("dialog");
      for (const [aba, enviarBotao] of [
        ["Sugerir Pauta", "Registrar Pauta"],
        ["Clube do Livro", "Sugerir para a Curadoria"],
      ]) {
        await modal.getByRole("button", { name: aba }).click();
        const aviso = modal.getByRole("region", { name: "Aviso de privacidade" });
        const botao = modal.getByRole("button", { name: enviarBotao });
        await aviso.scrollIntoViewIfNeeded();
        for (const t of ["Notion", "lixeira", "Responsável", "exclusão", "outras pessoas"]) {
          assert.ok((await aviso.innerText()).includes(t), t);
        }
        // Rolagem com a roda do mouse, como a pessoa faria.
        const area = await aviso.boundingBox();
        await pagina.mouse.move(tela.width / 2, tela.height / 2);
        await pagina.mouse.wheel(0, 3000);
        await pagina.waitForTimeout(200);
        const caixa = await botao.boundingBox();
        assert.ok(area && caixa.y >= 0 && caixa.y + caixa.height <= tela.height, `${aba}: botão fora da tela`);
        const avisoDepois = await aviso.boundingBox();
        assert.ok(avisoDepois.y < caixa.y, "aviso vem antes do botão");
        assert.ok(await modal.getByRole("button", { name: "Fechar janela" }).isVisible());
        const largura = await modal.evaluate((e) => e.scrollWidth);
        assert.ok(largura <= tela.width);
        if (process.env.TESTE_CAPTURAS) {
          await pagina.screenshot({
            path: path.join(process.env.TESTE_CAPTURAS, `aviso-${aba.split(" ")[0]}-${tela.width}.png`),
          });
        }
      }
    } finally {
      await navegador.close();
    }
  });
}
