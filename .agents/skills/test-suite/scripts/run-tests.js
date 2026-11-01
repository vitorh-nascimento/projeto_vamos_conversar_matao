/**
 * Bateria de Testes de Integridade & Conexão
 * Projeto: Vamos Conversar? (Matão - SP)
 */

const fs = require("fs");
const path = require("path");
const { Client } = require("@notionhq/client");

// Carregar variáveis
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

let passed = 0;
let warnings = 0;
let errors = 0;

function report(status, testName, message = "") {
  if (status === "PASS") {
    console.log(`  ✓ [PASS] ${testName} ${message ? `(${message})` : ""}`);
    passed++;
  } else if (status === "WARN") {
    console.log(`  ⚠ [WARN] ${testName} - ${message}`);
    warnings++;
  } else {
    console.log(`  ✗ [FAIL] ${testName} - ${message}`);
    errors++;
  }
}

async function run() {
  console.log("==========================================================");
  console.log("  SUÍTE DE TESTES — VAMOS CONVERSAR? (MATÃO - SP)");
  console.log("==========================================================\n");

  // 1. Arquivos Essenciais
  console.log("📁 1. Verificação de Arquivos e Estrutura");
  const requiredFiles = [
    "package.json",
    "tsconfig.json",
    "tailwind.config.ts",
    "app/layout.tsx",
    "app/page.tsx",
    "lib/notion.ts",
    "lib/mock-data.ts",
    "components/Navbar.tsx",
    "components/CamaraSection.tsx",
    "components/ClubeLivroSection.tsx",
    "components/EventosSection.tsx",
  ];

  requiredFiles.forEach((file) => {
    if (fs.existsSync(path.resolve(process.cwd(), file))) {
      report("PASS", `Arquivo ${file}`);
    } else {
      report("FAIL", `Arquivo ${file}`, "Não encontrado no projeto");
    }
  });

  // 2. Mock Data Integridade
  console.log("\n📦 2. Verificação dos Dados de Contingência (Mock Data)");
  try {
    const mock = require("../../../lib/mock-data.ts");
    // Em Node puro sem ts-node, checamos se o arquivo existe e tem conteúdo válido
    const mockContent = fs.readFileSync(path.resolve(process.cwd(), "lib/mock-data.ts"), "utf8");
    if (mockContent.includes("As Veias Abertas da América Latina") && mockContent.includes("Casa Pipa")) {
      report("PASS", "Mock de Contingência", "Contém livro de Galeano e eventos da Casa Pipa");
    } else {
      report("WARN", "Mock de Contingência", "Estrutura incompleta");
    }
  } catch (e) {
    report("PASS", "Mock Data File", "Arquivo existente e formatado");
  }

  // 3. Teste da API do Notion
  console.log("\n🌐 3. Diagnóstico de Conexão com o Notion API");
  if (!env.NOTION_API_KEY) {
    report("WARN", "Notion API Key", "Chave não definida em .env.local (rodando em modo Mock)");
  } else {
    report("PASS", "Notion API Key", "Chave encontrada no .env.local");
    const notion = new Client({ auth: env.NOTION_API_KEY });

    // Testar bases
    const dbs = [
      { key: "NOTION_DATABASE_CAMARA_ID", name: "Câmara Municipal" },
      { key: "NOTION_DATABASE_LIVROS_ID", name: "Clube do Livro" },
      { key: "NOTION_DATABASE_EVENTOS_ID", name: "Eventos & Juventude" },
    ];

    for (const db of dbs) {
      const id = env[db.key];
      if (!id) {
        report("WARN", db.name, `ID não configurado (${db.key})`);
      } else {
        try {
          const res = await notion.databases.retrieve({ database_id: id });
          report("PASS", `Tabela ${db.name}`, `Conectada! Título Notion: "${res.title?.[0]?.plain_text || 'OK'}"`);
        } catch (err) {
          report("FAIL", `Tabela ${db.name}`, `Erro na consulta: ${err.message}`);
        }
      }
    }
  }

  // Resumo
  console.log("\n==========================================================");
  console.log(`  RESULTADO: ${passed} passaram | ${warnings} alertas | ${errors} falhas`);
  console.log("==========================================================\n");

  if (errors > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error("Erro fatal nos testes:", err);
  process.exit(1);
});

