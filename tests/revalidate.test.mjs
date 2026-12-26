import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { SEGREDO, atualizarPagina, lerPagina, subirSite } from "./apoio.mjs";
import { subirNotionFalso } from "./notion-falso.mjs";

let notion, site;
before(async () => {
  notion = await subirNotionFalso(5220);
  site = await subirSite({ porta: 5221, env: { ...notion.env, REVALIDATION_SECRET: SEGREDO } });
});
after(async () => {
  await site?.parar();
  await notion?.parar();
});

const chamar = async (base, { caminho = "", method = "POST", segredo } = {}) =>
  (
    await fetch(`${base}/api/revalidate${caminho}`, {
      method,
      headers: segredo === undefined ? {} : { "x-revalidation-secret": segredo },
    })
  ).status;

test("recusa sem segredo, com segredo errado e com segredo no endereço", async () => {
  assert.equal(await chamar(site.url), 401);
  assert.equal(await chamar(site.url, { segredo: "errado" }), 401);
  assert.equal(await chamar(site.url, { caminho: `?secret=${SEGREDO}` }), 401);
  assert.equal(await chamar(site.url, { method: "GET", segredo: SEGREDO }), 405);
  await lerPagina(site);
  assert.equal(notion.estado.consultas, 0, "nenhuma recusa pode consultar o Notion");
});

test("POST com o segredo certo atualiza a página", async () => {
  assert.ok(!(await lerPagina(site)).includes("Pauta simulada completa"));
  assert.ok((await atualizarPagina(site)).includes("Pauta simulada completa"));
});

test("sem REVALIDATION_SECRET configurado, recusa tudo", async () => {
  const semSegredo = await subirSite({ porta: 5222 });
  try {
    assert.equal(await chamar(semSegredo.url), 503);
    assert.equal(await chamar(semSegredo.url, { segredo: "" }), 503);
  } finally {
    await semSegredo.parar();
  }
});
