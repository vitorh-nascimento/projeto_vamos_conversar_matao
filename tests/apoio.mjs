// Apoio dos testes: sobe o site já compilado e abre o navegador.
// As variáveis do Notion são sempre definidas aqui (mesmo vazias) para que um
// .env.local da máquina nunca leve os testes ao Notion real.
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const NEXT = path.join(RAIZ, "node_modules", "next", "dist", "bin", "next");

export const AMBIENTE_VAZIO = {
  NOTION_API_KEY: "",
  NOTION_BASE_URL: "",
  NOTION_DATABASE_CAMARA_ID: "",
  NOTION_DATABASE_LIVROS_ID: "",
  NOTION_DATABASE_EVENTOS_ID: "",
  NOTION_DATABASE_SUGESTOES_ID: "",
  REVALIDATION_SECRET: "",
  CRON_SECRET: "",
  LIMPEZA_SUGESTOES_ATIVA: "",
  NEXT_TELEMETRY_DISABLED: "1",
};

export const SEGREDO = "segredo-de-teste";

export async function subirSite({ porta, env = {}, modo = "start" }) {
  const processo = spawn(process.execPath, [NEXT, modo, "-p", String(porta)], {
    cwd: RAIZ,
    env: { ...process.env, ...AMBIENTE_VAZIO, ...env },
  });
  let saida = "";
  processo.stdout.on("data", (d) => (saida += d));
  processo.stderr.on("data", (d) => (saida += d));

  const url = `http://localhost:${porta}`;
  for (let i = 0; i < 120 && !saida.includes("Ready"); i++) {
    if (processo.exitCode !== null) throw new Error(`O site não subiu:\n${saida}`);
    await new Promise((r) => setTimeout(r, 250));
  }
  return {
    url,
    saida: () => saida,
    parar: () =>
      new Promise((resolve) => {
        if (processo.exitCode !== null) return resolve();
        processo.once("exit", resolve);
        processo.kill();
      }),
  };
}

/** Atualiza a página inicial, que é estática, e devolve o texto visível no HTML. */
export async function atualizarPagina(site) {
  const r = await fetch(`${site.url}/api/revalidate`, {
    method: "POST",
    headers: { "x-revalidation-secret": SEGREDO },
  });
  if (r.status !== 200) throw new Error(`revalidate respondeu ${r.status}`);
  return lerPagina(site);
}

export async function lerPagina(site) {
  // React separa textos vizinhos com comentários vazios.
  return (await (await fetch(site.url)).text()).replaceAll("<!-- -->", "");
}

export const TELAS = [
  { width: 360, height: 640 },
  { width: 1280, height: 800 },
];

export const abrirNavegador = () =>
  chromium.launch({ channel: process.env.TESTE_NAVEGADOR || "msedge" });
