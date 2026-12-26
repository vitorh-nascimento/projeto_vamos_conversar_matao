import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { RAIZ, SEGREDO, TELAS, abrirNavegador, atualizarPagina, lerPagina, subirSite } from "./apoio.mjs";
import { subirNotionFalso } from "./notion-falso.mjs";

// Todos os textos longos dos exemplos, lidos do próprio arquivo.
const EXEMPLOS = [
  ...readFileSync(path.join(RAIZ, "lib/mock-data.ts"), "utf8").matchAll(/"((?:[^"\\]|\\.){25,})"/g),
]
  .map((m) => m[1])
  // Nome da sede, que o rodapé já mostra como texto fixo do site.
  .filter((t) => t !== "Espaço Cultural Casa Pipa");

function semExemplos(html) {
  const texto = html.replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
  for (const exemplo of EXEMPLOS) assert.ok(!texto.includes(exemplo), `exemplo na página: ${exemplo}`);
  assert.ok(!texto.includes("Veias Abertas"));
  // O mockup tem livro, eventos e pautas de exemplo desenhados na imagem.
  assert.ok(!texto.includes("mockup-reference"));
}
const semScripts = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "");
const contar = (html, trecho) => semScripts(html).split(trecho).length - 1;

let notion, site, navegador;
before(async () => {
  notion = await subirNotionFalso(5220);
  site = await subirSite({ porta: 5221, env: { ...notion.env, REVALIDATION_SECRET: SEGREDO } });
  navegador = await abrirNavegador();
});
after(async () => {
  await navegador?.close();
  await site?.parar();
  await notion?.parar();
});

async function conferirTelas(nome) {
  for (const tela of TELAS) {
    const pagina = await navegador.newPage({ viewport: tela });
    await pagina.goto(site.url);
    const largura = await pagina.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(largura <= tela.width, `${nome}: rolagem horizontal em ${tela.width}px (${largura})`);
    if (process.env.TESTE_CAPTURAS) {
      await pagina.screenshot({
        path: path.join(process.env.TESTE_CAPTURAS, `${nome}-${tela.width}.png`),
        fullPage: true,
      });
    }
    await pagina.close();
  }
}

test("a lista de exemplos foi lida", () => assert.ok(EXEMPLOS.length > 20));

test("sem Notion configurado: três estados vazios e nenhum exemplo", async () => {
  // O build dos testes é feito sem Notion; esta é a página gerada nele.
  const html = await lerPagina(site);
  semExemplos(html);
  assert.equal(contar(html, "Sem dados no momento"), 3);
  assert.match(html, /Notion CMS: Não configurado/);
  await conferirTelas("sem-notion");
});

test("Notion com dados: mostra os dados e a data certa", async () => {
  notion.estado.modo = "completo";
  const html = await atualizarPagina(site);
  semExemplos(html);
  assert.equal(contar(html, "Sem dados no momento"), 0);
  for (const t of ["Pauta simulada completa", "Livro simulado", "Pergunta dois?", "Evento simulado", "Ciclo Ativo"]) {
    assert.ok(html.includes(t), t);
  }
  assert.match(html, /Sessão da Câmara: 01 de dez\. de 2026/);
  assert.match(html, /Notion CMS: Conectado</);
  await conferirTelas("com-notion");
});

test("campos ausentes não são inventados", async () => {
  notion.estado.modo = "parcial";
  const html = await atualizarPagina(site);
  semExemplos(html);
  assert.match(html, /Pauta só com título/);
  assert.match(html, /Não informado/);
  assert.match(html, /data não informada/);
  for (const t of ["Em Votação", "Ciclo Ativo", "LIVRO DO CICLO", "CASA PIPA</span>", "Link Direto", "Perguntas Norteadoras", "Invalid Date", "entrada franca", "undefined:"]) {
    assert.equal(contar(html, t), 0, t);
  }
  await conferirTelas("parcial");
});

for (const [modo, rodape] of [
  ["vazio", /Conectado, sem conteúdo/],
  ["falha", /Falha na consulta/],
]) {
  test(`Notion em ${modo}: estados vazios e rodapé real`, async () => {
    notion.estado.modo = modo;
    const html = await atualizarPagina(site);
    semExemplos(html);
    assert.equal(contar(html, "Sem dados no momento"), 3);
    assert.match(html, rodape);
    await conferirTelas(modo);
  });
}
