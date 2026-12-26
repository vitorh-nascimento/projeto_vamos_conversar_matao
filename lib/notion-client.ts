import { Client, LogLevel } from "@notionhq/client";

/** Cria o cliente do Notion, ou devolve null se a chave não estiver configurada. */
export function criarNotion(): Client | null {
  const auth = process.env.NOTION_API_KEY?.trim();
  if (!auth) return null;
  return new Client({
    auth,
    timeoutMs: 8000,
    logLevel: LogLevel.ERROR,
    // Só para testes: aponta para um servidor que imita o Notion.
    baseUrl: process.env.NOTION_BASE_URL?.trim() || undefined,
  });
}

/** Código do erro, sem a mensagem: ela pode repetir o conteúdo enviado. */
export function codigoDoErro(erro: unknown): string {
  const e = erro as { code?: unknown; name?: unknown } | null;
  return String(e?.code ?? e?.name ?? "desconhecido");
}
