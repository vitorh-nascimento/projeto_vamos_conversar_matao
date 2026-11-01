import { Client } from "@notionhq/client";
import {
  CamaraPauta,
  ClubeLivro,
  EventoComunitario,
  NotionSyncStatus,
} from "./types";
import {
  mockCamaraPautas,
  mockClubeLivroAtual,
  mockEventosComunitarios,
} from "./mock-data";

// Inicialização opcional do Notion Client
const notionApiKey = process.env.NOTION_API_KEY?.trim();
const camaraDbId = process.env.NOTION_DATABASE_CAMARA_ID?.trim();
const livrosDbId = process.env.NOTION_DATABASE_LIVROS_ID?.trim();
const eventosDbId = process.env.NOTION_DATABASE_EVENTOS_ID?.trim();

const notionClient = notionApiKey ? new Client({ auth: notionApiKey }) : null;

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
// BUSCA: CÂMARA MUNICIPAL DE MATÃO
// ==============================================================================

export async function getCamaraPautas(): Promise<CamaraPauta[]> {
  if (!notionClient || !camaraDbId) {
    return mockCamaraPautas;
  }

  try {
    // Consulta sem sort obrigatório para evitar erros caso a coluna 'Data' ainda não tenha sido criada
    const response = await notionClient.databases.query({
      database_id: camaraDbId,
    });

    if (!response.results || response.results.length === 0) {
      return mockCamaraPautas;
    }

    const pautas: CamaraPauta[] = response.results
      .map((page: any) => {
        const props = page.properties || {};
        const titulo = getTitle(props.Titulo || props.Name || props.title);
        
        // Se a linha no Notion estiver totalmente vazia (sem título), ignoramos
        if (!titulo) return null;

        const data =
          getDate(props.Data || props.Date || props["Data da Sessão"]) ||
          page.created_time?.split("T")[0] ||
          new Date().toISOString().split("T")[0];

        const tema = getSelect(props.Tema || props.Tags || props.Categoria) || "Geral";
        const resumo =
          getRichText(props.Resumo || props.Descricao) ||
          "Resumo em elaboração no Notion pelo coletivo.";
        const status = getSelect(props.Status) || "Em Votação";
        const linkOficial =
          getUrl(props.LinkOficial || props.Link) ||
          "https://www.camaramatao.sp.gov.br";

        return {
          id: page.id,
          titulo,
          data,
          tema,
          resumo,
          status,
          linkOficial,
        };
      })
      .filter((p): p is CamaraPauta => p !== null);

    // Se nenhuma linha válida foi preenchida ainda no Notion, exibe o mock como apoio
    return pautas.length > 0 ? pautas : mockCamaraPautas;
  } catch (error) {
    console.warn(
      "[Notion CMS] Falha ao consultar Câmara Municipal do Notion. Utilizando dados de contingência (mock).",
      error
    );
    return mockCamaraPautas;
  }
}

// ==============================================================================
// BUSCA: CLUBE DO LIVRO
// ==============================================================================

export async function getClubeLivroAtual(): Promise<ClubeLivro> {
  if (!notionClient || !livrosDbId) {
    return mockClubeLivroAtual;
  }

  try {
    const response = await notionClient.databases.query({
      database_id: livrosDbId,
    });

    if (!response.results || response.results.length === 0) {
      return mockClubeLivroAtual;
    }

    // Procura livro marcado como CicloAtual ou o primeiro livro preenchido
    let page: any = response.results.find((p: any) =>
      getCheckbox(p.properties?.CicloAtual)
    );
    if (!page) {
      page = response.results.find((p: any) =>
        getTitle(p.properties?.Livro || p.properties?.Name)
      );
    }

    if (!page) {
      return mockClubeLivroAtual;
    }

    const props = page.properties || {};
    const livro = getTitle(props.Livro || props.Name);
    if (!livro) {
      return mockClubeLivroAtual;
    }

    const autor = getRichText(props.Autor) || "Autor em definição";
    const cicloAtual = getCheckbox(props.CicloAtual);
    const leituraSugerida =
      getRichText(props.LeituraSugerida) || "Capítulos selecionados do mês";

    // Suporta tanto 'PerguntasNorteadoras' quanto 'PerguntaNorteadoras'
    const rawPerguntas =
      getRichText(props.PerguntasNorteadoras || props.PerguntaNorteadoras) || "";
    const perguntasNorteadoras = rawPerguntas
      ? rawPerguntas
          .split("\n")
          .map((p) => p.replace(/^[-*•\d.]\s*/, "").trim())
          .filter((p) => p.length > 0)
      : mockClubeLivroAtual.perguntasNorteadoras;

    const dataEncontro =
      getDate(props.DataEncontro) || mockClubeLivroAtual.dataEncontro;

    const capaUrl = getCoverOrImage(page) || mockClubeLivroAtual.capaUrl;

    return {
      id: page.id,
      livro,
      autor,
      cicloAtual,
      leituraSugerida,
      perguntasNorteadoras:
        perguntasNorteadoras.length > 0
          ? perguntasNorteadoras
          : mockClubeLivroAtual.perguntasNorteadoras,
      dataEncontro,
      localEncontro: "Espaço Casa Pipa (Matão - SP)",
      capaUrl,
      sinopse: mockClubeLivroAtual.sinopse,
    };
  } catch (error) {
    console.warn(
      "[Notion CMS] Falha ao consultar Clube do Livro do Notion. Utilizando dados de contingência (mock).",
      error
    );
    return mockClubeLivroAtual;
  }
}

// ==============================================================================
// BUSCA: EVENTOS & AÇÕES COMUNITÁRIAS
// ==============================================================================

export async function getEventosComunitarios(): Promise<EventoComunitario[]> {
  if (!notionClient || !eventosDbId) {
    return mockEventosComunitarios;
  }

  try {
    const response = await notionClient.databases.query({
      database_id: eventosDbId,
    });

    if (!response.results || response.results.length === 0) {
      return mockEventosComunitarios;
    }

    const eventos: EventoComunitario[] = response.results
      .map((page: any) => {
        const props = page.properties || {};
        const nome = getTitle(props.Nome || props.Name);
        if (!nome) return null;

        const local = getRichText(props.Local) || "Matão - SP";
        const dataHora = getDate(props.DataHora) || "A confirmar no WhatsApp";
        const categoria = getSelect(props.Categoria) || "Roda de Conversa";
        const linkInscricao =
          getUrl(props.LinkInscricao) ||
          process.env.NEXT_PUBLIC_WHATSAPP_URL ||
          "https://chat.whatsapp.com/invite-vamos-conversar-matao";

        return {
          id: page.id,
          nome,
          local,
          dataHora,
          categoria,
          linkInscricao,
          destaque:
            categoria.toLowerCase().includes("free fire") ||
            categoria.toLowerCase().includes("campeonato"),
          tagline: local.toLowerCase().includes("pipa")
            ? "Atividade confirmada no Espaço Cultural Casa Pipa com entrada franca."
            : "Atividade aberta no espaço público da cidade de Matão.",
        };
      })
      .filter((e): e is EventoComunitario => e !== null);

    return eventos.length > 0 ? eventos : mockEventosComunitarios;
  } catch (error) {
    console.warn(
      "[Notion CMS] Falha ao consultar Eventos do Notion. Utilizando dados de contingência (mock).",
      error
    );
    return mockEventosComunitarios;
  }
}

// ==============================================================================
// STATUS DE SINCRONIZAÇÃO GERAL
// ==============================================================================

export async function getNotionSyncStatus(): Promise<NotionSyncStatus> {
  const isConfigured = Boolean(
    notionApiKey && camaraDbId && livrosDbId && eventosDbId
  );

  return {
    isLive: isConfigured,
    camaraCount: mockCamaraPautas.length,
    livrosCount: 1,
    eventosCount: mockEventosComunitarios.length,
    lastUpdated: new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}
