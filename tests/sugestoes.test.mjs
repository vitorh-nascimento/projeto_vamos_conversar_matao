import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { subirSite } from "./apoio.mjs";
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
