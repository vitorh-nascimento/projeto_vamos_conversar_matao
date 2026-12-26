import { codigoDoErro, criarNotion } from "./notion-client";
import {
  CamaraPauta,
  ClubeLivro,
  Consulta,
  EventoComunitario,
  SituacaoDados,
} from "./types";
import {
  mockCamaraPautas,
  mockClubeLivroAtual,
  mockEventosComunitarios,
} from "./mock-data";

// ==============================================================================
// HELPERS PARA EXTRAÇÃO SEGURA DE PROPRIEDADES DO NOTION
// ==============================================================================

function getTitle(property: any): string {
  if (!property || property.type !== "title" || !Array.isArray(property.title)) {
    return "";
  }
  return property.title.map((t: any) => t.plain_text).join("").trim();
}

function getRichText(property: any): string {
  if (!property || property.type !== "rich_text" || !Array.isArray(property.rich_text)) {
    return "";
  }
  return property.rich_text.map((t: any) => t.plain_text).join("").trim();
}

function getSelect(property: any): string {
  if (!property || property.type !== "select" || !property.select) {
    return "";
  }
  return property.select.name || "";
}

function getDate(property: any): string {
  if (!property || property.type !== "date" || !property.date) {
    return "";
  }
  return property.date.start || "";
}

function getUrl(property: any): string {
  if (!property || property.type !== "url") {
    return "";
  }
  return property.url || "";
}

function getCheckbox(property: any): boolean {
  if (!property || property.type !== "checkbox") {
    return false;
  }
  return !!property.checkbox;
}

function getCoverOrImage(page: any): string | undefined {
  if (page.cover) {
    if (page.cover.type === "external") {
      return page.cover.external.url;
    }
    if (page.cover.type === "file") {
      return page.cover.file.url;
    }
  }
  return undefined;
}

// ==============================================================================
// CONSULTA COMUM
// ==============================================================================

/**
 * Lê uma tabela do Notion. Os exemplos só aparecem em desenvolvimento e sem
 * Notion configurado; em produção, a falta de dados é mostrada como tal.
 */
async function consultar<T>(
  nome: string,
  databaseId: string | undefined,
  vazio: T,
  exemplo: T,
  converter: (paginas: any[]) => T | null
): Promise<Consulta<T>> {
  const notion = criarNotion();
  const id = databaseId?.trim();
  if (!notion || !id) {
    return process.env.NODE_ENV === "development"
      ? { dados: exemplo, situacao: "exemplo" }
      : { dados: vazio, situacao: "nao-configurado" };
  }

  try {
    // Consulta sem sort obrigatório para evitar erros caso a coluna 'Data' ainda não tenha sido criada
    const { results } = await notion.databases.query({ database_id: id });
    const dados = converter(results);
    return dados ? { dados, situacao: "ok" } : { dados: vazio, situacao: "vazio" };
  } catch (erro) {
    console.warn(`[Notion CMS] Falha ao consultar ${nome}: ${codigoDoErro(erro)}`);
    return { dados: vazio, situacao: "falha" };
  }
}

// ==============================================================================
// BUSCA: CÂMARA MUNICIPAL DE MATÃO
// ==============================================================================

export function getCamaraPautas(): Promise<Consulta<CamaraPauta[]>> {
  return consultar<CamaraPauta[]>(
    "Câmara Municipal",
    process.env.NOTION_DATABASE_CAMARA_ID,
    [],
    mockCamaraPautas,
    (paginas) => {
      const pautas: CamaraPauta[] = [];
      for (const page of paginas) {
        const props = page.properties || {};
        const titulo = getTitle(props.Titulo || props.Name || props.title);
        if (!titulo) continue;

        pautas.push({
          id: page.id,
          titulo,
          data: getDate(props.Data || props.Date || props["Data da Sessão"]) || undefined,
          tema: getSelect(props.Tema || props.Tags || props.Categoria) || "Geral",
          resumo: getRichText(props.Resumo || props.Descricao) || "Resumo não informado.",
          status: getSelect(props.Status) || "Não informado",
          linkOficial: getUrl(props.LinkOficial || props.Link) || undefined,
        });
      }
      return pautas.length > 0 ? pautas : null;
    }
  );
}

// ==============================================================================
// BUSCA: CLUBE DO LIVRO
// ==============================================================================

export function getClubeLivroAtual(): Promise<Consulta<ClubeLivro | null>> {
  return consultar<ClubeLivro | null>(
    "Clube do Livro",
    process.env.NOTION_DATABASE_LIVROS_ID,
    null,
    mockClubeLivroAtual,
    (paginas) => {
      // Procura livro marcado como CicloAtual ou o primeiro livro preenchido
      const preenchidos = paginas.filter((p) =>
        getTitle(p.properties?.Livro || p.properties?.Name)
      );
      const page =
        preenchidos.find((p) => getCheckbox(p.properties.CicloAtual)) || preenchidos[0];
      if (!page) return null;

      const props = page.properties;
      return {
        id: page.id,
        livro: getTitle(props.Livro || props.Name),
        autor: getRichText(props.Autor) || undefined,
        cicloAtual: getCheckbox(props.CicloAtual),
        leituraSugerida: getRichText(props.LeituraSugerida) || undefined,
        // Suporta tanto 'PerguntasNorteadoras' quanto 'PerguntaNorteadoras'
        perguntasNorteadoras: getRichText(
          props.PerguntasNorteadoras || props.PerguntaNorteadoras
        )
          .split("\n")
          .map((p) => p.replace(/^[-*•\d.]\s*/, "").trim())
          .filter((p) => p.length > 0),
        dataEncontro: getDate(props.DataEncontro) || undefined,
        localEncontro: getRichText(props.Local) || undefined,
        capaUrl: getCoverOrImage(page),
        sinopse: getRichText(props.Sinopse) || undefined,
      };
    }
  );
}

// ==============================================================================
// BUSCA: EVENTOS & AÇÕES COMUNITÁRIAS
// ==============================================================================

export function getEventosComunitarios(): Promise<Consulta<EventoComunitario[]>> {
  return consultar<EventoComunitario[]>(
    "Eventos",
    process.env.NOTION_DATABASE_EVENTOS_ID,
    [],
    mockEventosComunitarios,
    (paginas) => {
      const eventos: EventoComunitario[] = [];
      for (const page of paginas) {
        const props = page.properties || {};
        const nome = getTitle(props.Nome || props.Name);
        if (!nome) continue;

        eventos.push({
          id: page.id,
          nome,
          local: getRichText(props.Local) || undefined,
          dataHora: getDate(props.DataHora) || undefined,
          categoria: getSelect(props.Categoria) || undefined,
          linkInscricao:
            getUrl(props.LinkInscricao) || process.env.NEXT_PUBLIC_WHATSAPP_URL || undefined,
        });
      }
      return eventos.length > 0 ? eventos : null;
    }
  );
}

// ==============================================================================
// SITUAÇÃO GERAL (RODAPÉ)
// ==============================================================================

/** Resume o resultado das três consultas: a pior situação prevalece. */
export function resumirSituacao(situacoes: SituacaoDados[]): SituacaoDados {
  const ordem: SituacaoDados[] = ["falha", "exemplo", "nao-configurado", "ok"];
  return ordem.find((s) => situacoes.includes(s)) ?? "vazio";
}
