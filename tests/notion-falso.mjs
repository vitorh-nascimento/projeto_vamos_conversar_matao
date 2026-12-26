// Servidor local que imita as rotas do Notion usadas pelo site.
import http from "node:http";

const texto = (t) => ({ type: "rich_text", rich_text: [{ plain_text: t }] });
const titulo = (t) => ({ type: "title", title: [{ plain_text: t }] });
const opcao = (name) => ({ type: "select", select: { name } });
const data = (start) => ({ type: "date", date: { start } });

const COMPLETO = {
  camara: [
    {
      id: "c1",
      properties: {
        Titulo: titulo("Pauta simulada completa"),
        Data: data("2026-12-01"),
        Tema: opcao("Transporte"),
        Resumo: texto("Resumo simulado."),
        Status: opcao("Aprovado"),
        LinkOficial: { type: "url", url: "https://exemplo.test/pauta" },
      },
    },
  ],
  livros: [
    {
      id: "l1",
      properties: {
        Livro: titulo("Livro simulado"),
        Autor: texto("Autora simulada"),
        CicloAtual: { type: "checkbox", checkbox: true },
        LeituraSugerida: texto("Capítulo simulado"),
        PerguntasNorteadoras: texto("- Pergunta um?\n- Pergunta dois?"),
        DataEncontro: data("2026-12-10T19:30:00.000-03:00"),
      },
    },
  ],
  eventos: [
    {
      id: "e1",
      properties: {
        Nome: titulo("Evento simulado"),
        Local: texto("Praça simulada"),
        DataHora: data("2026-12-20T16:00:00.000-03:00"),
        Categoria: opcao("Roda de Conversa"),
      },
    },
  ],
};

// Só o título preenchido: tudo o mais está ausente.
const PARCIAL = {
  camara: [{ id: "c1", created_time: "2026-12-05T00:00:00Z", properties: { Titulo: titulo("Pauta só com título") } }],
  livros: [{ id: "l1", properties: { Livro: titulo("Livro só com título") } }],
  eventos: [{ id: "e1", properties: { Nome: titulo("Evento só com nome") } }],
};
const VAZIO = { camara: [], livros: [], eventos: [] };
const CONTEUDO = { completo: COMPLETO, parcial: PARCIAL, vazio: VAZIO };

const coluna = (type) => ({ type });
const COLUNAS = {
  Titulo: coluna("title"),
  Bairro: coluna("select"),
  Mensagem: coluna("rich_text"),
  Tipo: coluna("select"),
  Status: coluna("select"),
  Data: coluna("date"),
};

async function lerCorpo(req) {
  let bruto = "";
  for await (const parte of req) bruto += parte;
  return bruto;
}

/** Recusa textos acima do limite por bloco, como o Notion real. */
function passaDoLimite(valor) {
  if (Array.isArray(valor)) return valor.some(passaDoLimite);
  if (typeof valor !== "object" || valor === null) return false;
  if (typeof valor.content === "string" && valor.content.length > 2000) return true;
  return Object.values(valor).some(passaDoLimite);
}

export async function subirNotionFalso(porta) {
  const estado = {
    modo: "completo",
    consultas: 0,
    colunas: COLUNAS,
    criadas: [],
    // Limpeza: páginas da base de sugestões e pedidos recebidos. `falhasDe` recebe
    // "consulta" ou o id da página e devolve { status, espera } para recusar o pedido.
    sugestoes: [],
    pedidosLimpeza: [],
    ignorarFiltro: false,
    maximoPorConsulta: 100,
    falhasDe: () => undefined,
  };
  const servidor = http.createServer(async (req, res) => {
    const responder = (status, corpo, cabecalhos = {}) => {
      res.writeHead(status, { "Content-Type": "application/json", ...cabecalhos });
      res.end(JSON.stringify(corpo));
    };
    if (estado.modo === "falha") {
      return responder(503, { object: "error", status: 503, code: "service_unavailable", message: "simulado" });
    }
    const recusar = (alvo) => {
      const falha = estado.falhasDe(alvo);
      if (!falha) return false;
      const code = falha.status === 429 ? "rate_limited" : "validation_error";
      // Como o Notion real pode fazer, a mensagem repete o conteúdo da página.
      const corpo = { object: "error", status: falha.status, code, message: JSON.stringify(estado.sugestoes[0]) };
      responder(falha.status, corpo, falha.espera ? { "Retry-After": String(falha.espera) } : {});
      return true;
    };
    if (req.method === "POST" && req.url === "/v1/databases/sugestoes/query") {
      const pedido = JSON.parse(await lerCorpo(req));
      estado.pedidosLimpeza.push({ tipo: "consulta", pedido });
      if (recusar(pedido.start_cursor ? "consulta-seguinte" : "consulta")) return;
      const antesDe = Date.parse(pedido.filter.created_time.before);
      const achadas = estado.sugestoes.filter(
        (p) => !p.in_trash && (estado.ignorarFiltro || Date.parse(p.created_time) < antesDe)
      );
      const inicio = Number(pedido.start_cursor ?? 0);
      const fim = inicio + Math.min(pedido.page_size, estado.maximoPorConsulta);
      const mais = fim < achadas.length;
      return responder(200, {
        object: "list",
        results: achadas.slice(inicio, fim),
        has_more: mais,
        next_cursor: mais ? String(fim) : null,
      });
    }
    const alterada = req.method === "PATCH" && req.url.match(/^\/v1\/pages\/([\w-]+)$/);
    if (alterada) {
      const pedido = JSON.parse(await lerCorpo(req));
      estado.pedidosLimpeza.push({ tipo: "alteracao", id: alterada[1], pedido });
      if (recusar(alterada[1])) return;
      const pagina = estado.sugestoes.find((p) => p.id === alterada[1]);
      Object.assign(pagina, pedido);
      return responder(200, pagina);
    }
    const consulta = req.url.match(/^\/v1\/databases\/(\w+)\/query$/);
    if (consulta) {
      estado.consultas++;
      return responder(200, { object: "list", results: CONTEUDO[estado.modo][consulta[1]], has_more: false });
    }
    if (req.method === "GET" && req.url === "/v1/databases/sugestoes") {
      return responder(200, { object: "database", properties: estado.colunas });
    }
    if (req.method === "POST" && req.url === "/v1/pages") {
      const bruto = await lerCorpo(req);
      const pagina = JSON.parse(bruto);
      // No modo "recusa", a mensagem de erro repete o que foi enviado.
      if (estado.modo === "recusa" || passaDoLimite(pagina)) {
        return responder(400, { object: "error", status: 400, code: "validation_error", message: bruto });
      }
      estado.criadas.push(pagina);
      return responder(200, { object: "page", id: "nova" });
    }
    responder(404, { object: "error", status: 404, code: "object_not_found", message: req.url });
  });
  await new Promise((r) => servidor.listen(porta, "127.0.0.1", r));

  return {
    estado,
    env: {
      NOTION_API_KEY: "chave-simulada",
      NOTION_BASE_URL: `http://127.0.0.1:${porta}`,
      NOTION_DATABASE_CAMARA_ID: "camara",
      NOTION_DATABASE_LIVROS_ID: "livros",
      NOTION_DATABASE_EVENTOS_ID: "eventos",
      NOTION_DATABASE_SUGESTOES_ID: "sugestoes",
    },
    parar: () => {
      servidor.closeAllConnections();
      return new Promise((r) => servidor.close(r));
    },
  };
}
