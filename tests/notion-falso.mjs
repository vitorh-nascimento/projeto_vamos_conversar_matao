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

export async function subirNotionFalso(porta) {
  const estado = { modo: "completo", consultas: 0 };
  const servidor = http.createServer((req, res) => {
    const responder = (status, corpo) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(corpo));
    };
    if (estado.modo === "falha") {
      return responder(503, { object: "error", status: 503, code: "service_unavailable", message: "simulado" });
    }
    const consulta = req.url.match(/^\/v1\/databases\/(\w+)\/query$/);
    if (consulta) {
      estado.consultas++;
      return responder(200, { object: "list", results: CONTEUDO[estado.modo][consulta[1]], has_more: false });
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
    },
    parar: () => {
      servidor.closeAllConnections();
      return new Promise((r) => servidor.close(r));
    },
  };
}
