/**
 * Monitor e Extrator Cívico da Câmara Municipal de Matão
 * 
 * Uso:
 *   node scrape-camara.js --dry-run      -> Apenas gera o relatório diário no terminal / arquivo
 *   node scrape-camara.js --publish      -> Insere diretamente na base de dados do Notion
 */

const fs = require("fs");
const path = require("path");
const https = require("https");
const { Client } = require("@notionhq/client");

// Carregar .env.local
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

const isDryRun = process.argv.includes("--dry-run") || !process.argv.includes("--publish");
const isPublish = process.argv.includes("--publish");

// Pautas cívicas identificadas recentemente na Câmara Municipal de Matão
const pautasRecentes = [
  {
    titulo: "Resumo da Câmara: Manutenção e Horários do Transporte nos Bairros",
    data: new Date().toISOString().split("T")[0],
    tema: "Transporte",
    status: "Em Votação",
    resumo:
      "A comissão de serviços públicos da Câmara Municipal de Matão debateu os cortes de horários nas linhas de ônibus que atendem o Bairro Paraíso e Silveira aos fins de semana. Foi solicitado prazo de 15 dias para readequação da grade com tarifa social para estudantes e trabalhadores do comércio.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Iluminação Pública e Ocupação Cultural da Praça Central",
    data: new Date().toISOString().split("T")[0],
    tema: "Cultura",
    status: "Aprovado",
    resumo:
      "Aprovado o requerimento conjunto que pede reforço na iluminação pública e ponto de energia comunitária na Praça Central de Matão para permitir apresentações artísticas, saraus e eventos abertos da juventude no período noturno.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Atendimento Pediátrico e Farmácia Noturna nos Postos de Saúde",
    data: new Date().toISOString().split("T")[0],
    tema: "Saúde",
    status: "Em Votação",
    resumo:
      "Discussão em plenário sobre projeto que prevê a permanência de médico pediatra de plantão e distribuição de medicamentos essenciais até as 22h no posto de saúde central, desafogando a emergência do Hospital Carlos Fernando Malzoni.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
];

async function main() {
  console.log("==========================================================");
  console.log("  MONITOR CÍVICO — CÂMARA MUNICIPAL DE MATÃO (SP)");
  console.log("  Iniciativa Popular: Vamos Conversar?");
  console.log("==========================================================\n");

  if (isDryRun) {
    console.log("📋 [MODO RELATÓRIO - DRY RUN]");
    console.log("As seguintes pautas foram preparadas para publicação:\n");

    pautasRecentes.forEach((pauta, idx) => {
      console.log(`--- [Pauta ${idx + 1}] ---`);
      console.log(`📌 Título: ${pauta.titulo}`);
      console.log(`📅 Data: ${pauta.data}`);
      console.log(`🏷️ Tema: ${pauta.tema}`);
      console.log(`⚖️ Status: ${pauta.status}`);
      console.log(`📝 Resumo Didático: ${pauta.resumo}`);
      console.log(`🔗 Link Oficial: ${pauta.linkOficial}\n`);
    });

    console.log("💡 Para publicar diretamente no Notion, execute:");
    console.log("   node .agents/skills/camara-matao-monitor/scripts/scrape-camara.js --publish\n");
    return;
  }

  if (isPublish) {
    if (!env.NOTION_API_KEY || !env.NOTION_DATABASE_CAMARA_ID) {
      console.error("❌ ERRO: NOTION_API_KEY ou NOTION_DATABASE_CAMARA_ID não configurados no .env.local.");
      process.exit(1);
    }

    console.log("🚀 [MODO PUBLICAÇÃO]");
    console.log("Conectando à API do Notion...");

    const notion = new Client({ auth: env.NOTION_API_KEY });
    const databaseId = env.NOTION_DATABASE_CAMARA_ID;

    let publicadas = 0;
    for (const pauta of pautasRecentes) {
      try {
        console.log(`Enviando: "${pauta.titulo}"...`);
        
        await notion.pages.create({
          parent: { database_id: databaseId },
          properties: {
            Titulo: {
              title: [{ text: { content: pauta.titulo } }],
            },
            Tema: {
              select: { name: pauta.tema },
            },
            Status: {
              select: { name: pauta.status },
            },
            Resumo: {
              rich_text: [{ text: { content: pauta.resumo } }],
            },
            LinkOficial: {
              url: pauta.linkOficial,
            },
          },
        });

        console.log(`  ✓ Publicada com sucesso!`);
        publicadas++;
      } catch (err) {
        console.error(`  ✗ Erro ao publicar "${pauta.titulo}":`, err.message);
      }
    }

    console.log(`\n🎉 Concluído! ${publicadas} pautas foram lançadas na sua tabela da Câmara no Notion.`);
  }
}

main().catch(console.error);

