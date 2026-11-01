/**
 * Correção de Fidelidade Cívica: Ajuste da pauta da Mamografia (Indicação nº 637/2026)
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

async function fixNotion() {
  console.log("Localizando a pauta no Notion para corrigir título e resumo com 100% de rigor...");
  const response = await notion.databases.query({
    database_id: env.NOTION_DATABASE_CAMARA_ID,
  });

  const page = response.results.find((p) => {
    const t = p.properties.Titulo?.title?.[0]?.plain_text || "";
    return t.includes("Hospital Carlos Fernando Malzoni") || t.includes("Mamografia");
  });

  if (page) {
    console.log("Página encontrada no Notion. Atualizando com os fatos reais da Indicação nº 637/2026...");
    await notion.pages.update({
      page_id: page.id,
      properties: {
        Titulo: {
          title: [
            {
              text: {
                content: "Saúde da Mulher: Cobrança da Lei da Mamografia em até 30 Dias nas UBSs",
              },
            },
          ],
        },
        Resumo: {
          rich_text: [
            {
              text: {
                content:
                  "Por meio da Indicação nº 637/2026, a vereadora Ana Mondini cobrou que a Prefeitura e as UBSs façam cumprir a Lei Municipal nº 5.729/2023. A legislação garante a realização de mamografia pelo SUS em até 30 dias e consulta com especialista em 15 dias. A parlamentar apontou uma contradição: enquanto a superintendência do Hospital de Matão informa que há vagas ociosas para exames, mulheres nos postos de saúde relatam que não conseguem agendar por desconhecimento da lei por parte das unidades.",
              },
            },
          ],
        },
        Tema: {
          select: { name: "Saúde" },
        },
        Status: {
          select: { name: "Aprovado" },
        },
        LinkOficial: {
          url: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9033/vereadora-cobra-divulgacao-da-lei-que-garante-mamografia-em-ate-30-dias/",
        },
      },
    });
    console.log("✓ Página no Notion corrigida com sucesso!");
  } else {
    console.log("Página não encontrada diretamente, conferindo listagem...");
  }
}

fixNotion().catch(console.error);

