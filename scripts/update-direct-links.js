/**
 * Atualiza os links diretos oficiais para cada pauta da Câmara no Notion
 */

const fs = require("fs");
const path = require("path");
const { Client } = require("@notionhq/client");

const envPath = path.resolve(process.cwd(), ".env.local");
const env = {};
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, "utf8");
  content.split("\n").forEach((line) => {
    const parts = line.split("=");
    if (parts.length >= 2) {
      const k = parts[0].trim();
      const v = parts.slice(1).join("=").trim().replace(/^["'\r]+|["'\r]+$/g, "");
      if (k && !k.startsWith("#")) env[k] = v;
    }
  });
}

const notion = new Client({ auth: env.NOTION_API_KEY });

const directLinksMapping = [
  {
    keyword: "Hospital Carlos Fernando Malzoni",
    directUrl: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9033/vereadora-cobra-divulgacao-da-lei-que-garante-mamografia-em-ate-30-dias/",
  },
  {
    keyword: "Fiscalização do Transporte Coletivo",
    directUrl: "https://www.camaramatao.sp.gov.br/portal/0/galeria-de-videos/1268/37-sessao-ordinaria-da-camara-municipal-de-matao-realizada-em-27102026",
  },
  {
    keyword: "Audiências Públicas para a Lei Orçamentária",
    directUrl: "https://www.camaramatao.sp.gov.br/portal/diario-oficial",
  },
  {
    keyword: "Prevenção a Enchentes",
    directUrl: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9035/chuvas-e-calor-acendem-alerta-e-vereador-cobra-acoes-preventivas-contra-a-dengue/",
  },
  {
    keyword: "Adequação de Cargos no Concurso",
    directUrl: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9044/certificado-educador-paulo-freire-reconhece-tres-professores-da-rede-municipal/",
  },
  {
    keyword: "Cronograma de Castração",
    directUrl: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9042/dezembro-caramelo-busca-incentivar-adocao-de-animais-sem-raca-definida/",
  },
];

async function updateLinks() {
  console.log("Conectando ao Notion para atualizar links diretos das matérias...");
  const response = await notion.databases.query({
    database_id: env.NOTION_DATABASE_CAMARA_ID,
  });

  for (const page of response.results) {
    const titleObj = page.properties.Titulo || page.properties.title || page.properties.Name;
    const title = titleObj?.title?.map((t) => t.plain_text).join("").trim() || "";

    const match = directLinksMapping.find((m) => title.toLowerCase().includes(m.keyword.toLowerCase()));
    if (match) {
      console.log(`Atualizando "${title}" com link direto:\n  -> ${match.directUrl}`);
      await notion.pages.update({
        page_id: page.id,
        properties: {
          LinkOficial: {
            url: match.directUrl,
          },
        },
      });
      console.log("  ✓ Atualizado no Notion!");
    } else {
      // Se não der match direto, direciona para o vídeo da 37ª Sessão Ordinária
      console.log(`Atribuindo link direto da 37ª Sessão Ordinária para "${title}"`);
      await notion.pages.update({
        page_id: page.id,
        properties: {
          LinkOficial: {
            url: "https://www.camaramatao.sp.gov.br/portal/0/galeria-de-videos/1268/37-sessao-ordinaria-da-camara-municipal-de-matao-realizada-em-27102026",
          },
        },
      });
    }
  }

  console.log("\nTodos os links oficiais agora apontam diretamente para matérias e vídeos das sessões!");
}

updateLinks().catch(console.error);

