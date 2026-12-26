import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { after, before, beforeEach, test } from "node:test";
import { RAIZ, SEGREDO, subirSite } from "./apoio.mjs";
import { subirNotionFalso } from "./notion-falso.mjs";

const ROTA = "/api/cron/limpar-sugestoes";
const PRIVADO = ["Bairro Sigiloso", "Relato Sigiloso", "Autora Sigilosa"];
const env = (extra) => ({ ...notion.env, CRON_SECRET: SEGREDO, ...extra });

let notion, ativo;
before(async () => {
  notion = await subirNotionFalso(5230);
  ativo = await subirSite({ porta: 5231, env: env({ LIMPEZA_SUGESTOES_ATIVA: "1" }) });
});
after(async () => {
  await ativo?.parar();
  await notion?.parar();
});
beforeEach(() => {
  Object.assign(notion.estado, {
    modo: "completo",
    sugestoes: [],
    pedidosLimpeza: [],
    ignorarFiltro: false,
    maximoPorConsulta: 100,
    falhasDe: () => undefined,
  });
});

const pagina = (id, dias, base = "sugestoes") => ({
  object: "page",
  id,
  parent: { type: "database_id", database_id: base },
  created_time: new Date(Date.now() - dias * 24 * 60 * 60 * 1000).toISOString(),
  properties: { Titulo: { type: "title", title: [{ plain_text: PRIVADO.join(" ") }] } },
});

async function chamar(site, { caminho = "", autorizacao = `Bearer ${SEGREDO}`, method } = {}) {
  const r = await fetch(`${site.url}${ROTA}${caminho}`, {
    method,
    headers: autorizacao === null ? {} : { Authorization: autorizacao },
  });
  const texto = await r.text();
  return { status: r.status, texto, corpo: texto ? JSON.parse(texto) : null };
}

const naLixeira = () => notion.estado.sugestoes.filter((p) => p.in_trash).map((p) => p.id);
const alteracoes = () => notion.estado.pedidosLimpeza.filter((p) => p.tipo === "alteracao");

async function comSite(extra, usar) {
  const site = await subirSite({ porta: 5232, env: env(extra) });
  try {
    await usar(site);
  } finally {
    await site.parar();
  }
}

test("recusa sem segredo, com segredo errado e com segredo no endereço", async () => {
  notion.estado.sugestoes = [pagina("velha", 40)];
  for (const autorizacao of [null, "", "Bearer", "Bearer errado", SEGREDO, "Bearer undefined"]) {
    assert.equal((await chamar(ativo, { autorizacao })).status, 401);
  }
  assert.equal((await chamar(ativo, { autorizacao: null, caminho: `?secret=${SEGREDO}` })).status, 401);
  assert.equal((await chamar(ativo, { method: "POST" })).status, 405);
  assert.equal(notion.estado.pedidosLimpeza.length, 0, "nenhuma recusa pode chegar ao Notion");
});

test("sem CRON_SECRET configurado, recusa tudo", async () => {
  await comSite({ CRON_SECRET: "", LIMPEZA_SUGESTOES_ATIVA: "1" }, async (site) => {
    for (const autorizacao of [null, "Bearer ", "Bearer undefined", `Bearer ${SEGREDO}`]) {
      assert.equal((await chamar(site, { autorizacao })).status, 503);
    }
  });
  assert.equal(notion.estado.pedidosLimpeza.length, 0);
});

test("move só o que passou de 30 dias e não registra conteúdo", async () => {
  notion.estado.sugestoes = [pagina("velha", 30.01), pagina("nova", 29.99), pagina("hoje", 0)];
  const r = await chamar(ativo);
  assert.equal(r.status, 200);
  assert.deepEqual(naLixeira(), ["velha"]);
  assert.deepEqual(alteracoes().map((a) => a.pedido), [{ in_trash: true }]);
  assert.deepEqual(r.corpo, {
    simulacao: false, vencidas: 1, movidas: 1, falhas: 0, restantes: 0, consultaCompleta: true, erros: [],
  });
  assert.match(ativo.saida(), /\[Limpeza\] Execução: vencidas=1 movidas=1/);
});

test("sem LIMPEZA_SUGESTOES_ATIVA=1, só conta", async () => {
  notion.estado.sugestoes = [pagina("velha", 40), pagina("nova", 1)];
  for (const valor of ["", "0", "true"]) {
    await comSite({ LIMPEZA_SUGESTOES_ATIVA: valor }, async (site) => {
      const { status, corpo } = await chamar(site);
      assert.equal(status, 200);
      assert.equal(corpo.simulacao, true);
      assert.equal(corpo.vencidas, 1);
      assert.equal(corpo.movidas, 0);
    });
  }
  assert.equal(alteracoes().length, 0);
});

test("?simular=1 só conta, mesmo com a limpeza ativa", async () => {
  notion.estado.sugestoes = [pagina("a", 40), pagina("b", 50)];
  const { status, corpo } = await chamar(ativo, { caminho: "?simular=1" });
  assert.equal(status, 200);
  assert.equal(corpo.simulacao, true);
  assert.equal(corpo.vencidas, 2);
  assert.equal(alteracoes().length, 0);
});

test("percorre todas as páginas da consulta", async () => {
  notion.estado.maximoPorConsulta = 2;
  notion.estado.sugestoes = Array.from({ length: 5 }, (_, i) => pagina(`p${i}`, 40));
  const { status, corpo } = await chamar(ativo);
  assert.equal(status, 200);
  assert.equal(corpo.movidas, 5);
  assert.equal(naLixeira().length, 5);
  assert.equal(notion.estado.pedidosLimpeza.filter((p) => p.tipo === "consulta").length, 3);
});

test("se a segunda parte da consulta falhar, a primeira é movida", async () => {
  notion.estado.maximoPorConsulta = 2;
  notion.estado.sugestoes = Array.from({ length: 3 }, (_, i) => pagina(`p${i}`, 40));
  notion.estado.falhasDe = (alvo) => (alvo === "consulta-seguinte" ? { status: 400 } : undefined);
  const { status, corpo } = await chamar(ativo);
  assert.equal(status, 500);
  assert.equal(corpo.movidas, 2);
  assert.equal(corpo.consultaCompleta, false);
});

test("espera o Retry-After quando o Notion limita as chamadas", async () => {
  notion.estado.sugestoes = [pagina("a", 40)];
  const recusadas = new Set();
  notion.estado.falhasDe = (alvo) => {
    if (recusadas.has(alvo)) return undefined;
    recusadas.add(alvo);
    return { status: 429, espera: 1 };
  };
  const inicio = Date.now();
  const { status, corpo } = await chamar(ativo);
  assert.equal(status, 200);
  assert.equal(corpo.movidas, 1);
  assert.ok(Date.now() - inicio >= 2000, "são duas esperas de 1 segundo");
});

test("uma página com erro não impede as outras", async () => {
  notion.estado.sugestoes = [pagina("a", 40), pagina("ruim", 40), pagina("c", 40)];
  notion.estado.falhasDe = (alvo) => (alvo === "ruim" ? { status: 400 } : undefined);
  const { status, corpo, texto } = await chamar(ativo);
  assert.equal(status, 500);
  assert.deepEqual(naLixeira(), ["a", "c"]);
  assert.equal(corpo.falhas, 1);
  assert.deepEqual(corpo.erros, ["validation_error"]);
  for (const trecho of PRIVADO) assert.ok(!texto.includes(trecho));
});

test("não mexe em página recente ou de outra base, mesmo que a consulta devolva", async () => {
  notion.estado.ignorarFiltro = true;
  const semData = { ...pagina("sem-data", 40), created_time: undefined };
  notion.estado.sugestoes = [pagina("nova", 5), pagina("camara", 40, "camara"), semData, pagina("velha", 40)];
  assert.equal((await chamar(ativo)).status, 200);
  assert.deepEqual(naLixeira(), ["velha"]);
});

test("recusa se o ID das sugestões for o de outra base", async () => {
  await comSite(
    { LIMPEZA_SUGESTOES_ATIVA: "1", NOTION_DATABASE_EVENTOS_ID: "SUGES-TOES" },
    async (site) => assert.equal((await chamar(site)).status, 503)
  );
  assert.equal(notion.estado.pedidosLimpeza.length, 0);
});

test("os logs não trazem texto, bairro, autor nem ID", () => {
  const saida = ativo.saida();
  assert.match(saida, /erros=validation_error/);
  for (const trecho of [...PRIVADO, "ruim", SEGREDO]) assert.ok(!saida.includes(trecho));
});

test("o aviso e a limpeza usam o mesmo prazo, e o cron aponta para a rota uma vez por dia", () => {
  const ler = (arquivo) => readFileSync(path.join(RAIZ, arquivo), "utf8");
  assert.match(ler("lib/privacidade.ts"), /prazo: `\$\{PRAZO_DIAS\} dias`/);
  assert.match(ler("lib/limpeza-sugestoes.ts"), /PRAZO_DIAS \* DIA_MS/);
  const { crons } = JSON.parse(ler("vercel.json"));
  assert.equal(crons.length, 1);
  assert.equal(crons[0].path, ROTA);
  assert.match(crons[0].schedule, /^\d+ \d+ \* \* \*$/);
});
