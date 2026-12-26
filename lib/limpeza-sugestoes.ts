import type { Client } from "@notionhq/client";
import { codigoDoErro } from "./notion-client";
import { PRAZO_DIAS } from "./privacidade";

const DIA_MS = 24 * 60 * 60 * 1000;
/** O Notion aceita em média 3 pedidos por segundo. */
const INTERVALO_MS = 350;
const TENTATIVAS = 4;
const OUTRAS_BASES = [
  "NOTION_DATABASE_CAMARA_ID",
  "NOTION_DATABASE_LIVROS_ID",
  "NOTION_DATABASE_EVENTOS_ID",
];

/** Só quantidades e códigos de erro: nada aqui identifica uma sugestão. */
export type ResultadoLimpeza = {
  vencidas: number;
  movidas: number;
  falhas: number;
  restantes: number;
  /** false quando a consulta parou no meio: pode haver mais vencidas. */
  consultaCompleta: boolean;
  erros: string[];
};

/** Base de sugestões, ou null se faltar ou se o ID for o de outra base do site. */
export function baseDeSugestoes(): string | null {
  const id = process.env.NOTION_DATABASE_SUGESTOES_ID?.trim();
  if (!id) return null;
  const repetida = OUTRAS_BASES.some((nome) => normalizar(process.env[nome]) === normalizar(id));
  return repetida ? null : id;
}

/**
 * Move para a lixeira do Notion as sugestões criadas há mais de PRAZO_DIAS.
 * Com `simular`, só conta. Para antes de `fimMs`; o que sobrar fica para o dia seguinte.
 */
export async function limparSugestoes(
  notion: Client,
  baseId: string,
  { simular, fimMs }: { simular: boolean; fimMs: number }
): Promise<ResultadoLimpeza> {
  const corte = Date.now() - PRAZO_DIAS * DIA_MS;
  const erros = new Set<string>();
  const vencidas = new Set<string>();
  let consultaCompleta = false;

  // Junta todos os IDs antes de mover: mover durante a paginação faria pular páginas.
  try {
    let cursor: string | undefined;
    do {
      const start_cursor = cursor;
      const lista = await comRepeticao(fimMs, () =>
        notion.databases.query({
          database_id: baseId,
          filter: {
            timestamp: "created_time",
            created_time: { before: new Date(corte).toISOString() },
          },
          page_size: 100,
          start_cursor,
        })
      );
      for (const pagina of lista.results) {
        if (podeMover(pagina, baseId, corte)) vencidas.add(pagina.id);
      }
      cursor = lista.next_cursor ?? undefined;
    } while (cursor);
    consultaCompleta = true;
  } catch (erro) {
    erros.add(codigoDoErro(erro));
  }

  let movidas = 0;
  let falhas = 0;
  if (!simular) {
    for (const page_id of vencidas) {
      if (Date.now() >= fimMs) break;
      try {
        await comRepeticao(fimMs, () => notion.pages.update({ page_id, in_trash: true }));
        movidas++;
      } catch (erro) {
        falhas++;
        erros.add(codigoDoErro(erro));
      }
    }
  }

  return {
    vencidas: vencidas.size,
    movidas,
    falhas,
    restantes: vencidas.size - movidas - falhas,
    consultaCompleta,
    erros: [...erros],
  };
}

/** Confere de novo a base e a data, sem confiar só no filtro da consulta. */
function podeMover(pagina: object, baseId: string, corte: number): boolean {
  const { parent, created_time } = pagina as {
    parent?: { database_id?: string };
    created_time?: string;
  };
  return (
    normalizar(parent?.database_id) === normalizar(baseId) &&
    Date.parse(created_time ?? "") < corte
  );
}

/** O mesmo ID aparece com e sem hífens. */
function normalizar(id: string | undefined): string {
  return (id ?? "").trim().replaceAll("-", "").toLowerCase();
}

/**
 * Espera o intervalo mínimo e repete em limite de chamadas, erro do servidor ou queda
 * de rede. Repetir é seguro: consultar não altera nada e mover duas vezes dá no mesmo.
 */
async function comRepeticao<T>(fimMs: number, chamar: () => Promise<T>): Promise<T> {
  for (let tentativa = 1; ; tentativa++) {
    await esperar(INTERVALO_MS);
    try {
      return await chamar();
    } catch (erro) {
      const { status, headers } = erro as { status?: number; headers?: Headers };
      const temporario = status === undefined || status === 429 || status >= 500;
      const pausa = Number(headers?.get("retry-after")) * 1000 || 500 * 2 ** tentativa;
      if (!temporario || tentativa === TENTATIVAS || Date.now() + pausa >= fimMs) throw erro;
      await esperar(pausa);
    }
  }
}

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));
