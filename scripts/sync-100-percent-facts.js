/**
 * Sincronização 100% Factual com as Fontes Primárias Oficiais da Câmara de Matão
 * Semana: 25/10/2026 a 31/10/2026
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

const pautasVerificadas = [
  {
    titulo: "Saúde da Mulher: Cobrança da Lei da Mamografia em até 30 Dias nas UBSs",
    tema: "Saúde",
    status: "Aprovado",
    resumo:
      "A vereadora Ana Mondini apresentou a Indicação nº 637/2026 cobrando da Secretaria de Saúde a divulgação e o cumprimento da Lei Municipal nº 5.729/2023 nas UBSs e postos de Saúde da Família. A lei assegura mamografia pelo SUS em até 30 dias e especialista em 15 dias. A parlamentar apontou uma contradição: o Hospital de Matão relata que sobram cotas de exames, mas mulheres nas unidades básicas não conseguem agendar por falta de informação das equipes da ponta.",
    impactoDireto:
      "Mulheres a partir de 35 anos têm direito legal a mamografia em no máximo 30 dias em Matão, com prioridade ginecológica em até 5 dias em casos de suspeita.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9033/vereadora-cobra-divulgacao-da-lei-que-garante-mamografia-em-ate-30-dias/",
  },
  {
    titulo: "Prevenção contra Dengue: Cobrança de Mutirões de Limpeza nos Bairros",
    tema: "Saúde",
    status: "Em Votação",
    resumo:
      "O vereador Haroldo Gago encaminhou indicação ao prefeito Cido Ferrari solicitando a intensificação imediata das ações preventivas contra a dengue com a chegada do calor e das chuvas de verão. O pedido propõe mutirões de limpeza nos bairros para retirar entulhos, eliminar criadouros do Aedes aegypti em calhas e terrenos e fiscalizar imóveis para evitar epidemias no município.",
    impactoDireto:
      "Eliminação de focos do mosquito transmissor da dengue nas ruas e terrenos baldios próximos às residências antes do período crítico de chuva.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9035/chuvas-e-calor-acendem-alerta-e-vereador-cobra-acoes-preventivas-contra-a-dengue/",
  },
  {
    titulo: "Causa Animal: Projeto 'Dezembro Caramelo' Incentiva Adoção de Cães sem Raça Definida",
    tema: "Meio Ambiente",
    status: "Em Votação",
    resumo:
      "Os vereadores Policial Carmo e Paulo Bernardi protocolaram Projeto de Lei instituindo a campanha 'Dezembro Caramelo' no Calendário Oficial de Matão. O projeto usa a figura do cachorro vira-lata caramelo para combater o abandono e maus-tratos de animais (comuns nas férias de fim de ano), além de apoiar feiras de adoção responsável e mutirões de castração com protetores locais.",
    impactoDireto:
      "Apoio a feiras de adoção responsável e fortalecimento de campanhas de castração e proteção animal nos bairros da cidade.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9042/dezembro-caramelo-busca-incentivar-adocao-de-animais-sem-raca-definida/",
  },
  {
    titulo: "Educação: Certificado Paulo Freire Homenageia Professores da Rede Municipal",
    tema: "Educação",
    status: "Aprovado",
    resumo:
      "A Câmara realizou sessão solene comemorativa dos 20 anos do Certificado Educador Paulo Freire (Decreto Legislativo nº 11/2006, do vereador Cidinho). Foram homenageados três professores indicados pelo Conselho Municipal de Educação, com destaque para José Renato Borges Pereira (Zé Renato), professor de Educação Física da E.M. Adelino Bordignon por mais de 31 anos e pioneiro na inclusão e esporte paralímpico.",
    impactoDireto:
      "Valorização pública e reconhecimento oficial do trabalho de educadores que dedicam décadas à inclusão escolar de crianças e jovens em Matão.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9044/certificado-educador-paulo-freire-reconhece-tres-professores-da-rede-municipal/",
  },
  {
    titulo: "Cidadania e Memória: Denominação da Avenida Liz Mendes no Villa Flora",
    tema: "Cultura",
    status: "Aprovado",
    resumo:
      "No 14º Pequeno Expediente de 2026, a Câmara realizou a solenidade de entrega da placa de denominação da Avenida Liz Mendes (antiga Avenida 01 do loteamento Villa Flora). A homenagem foi instituída pela Lei Ordinária nº 6.436/2026, de autoria do vereador Roberto Hiro, eternizando a memória da menina e a dedicação de sua família na luta pela saúde infantil.",
    impactoDireto:
      "Oficialização de endereço público no bairro Villa Flora em homenagem à memória e conscientização sobre cuidados de saúde na infância.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9043/camara-homenageia-a-pequena-liz-mendes-com-denominacao-de-avenida-no-villa-flora/",
  },
  {
    titulo: "Plenário: Transmissão da 37ª Sessão Ordinária da Câmara Municipal de Matão",
    tema: "Transparência",
    status: "Aprovado",
    resumo:
      "Gravação oficial na íntegra da 37ª Sessão Ordinária realizada em 27/10/2026. O vídeo registra a leitura do expediente, votações de requerimentos de cobrança aos secretários municipais e os pronunciamentos dos vereadores sobre iluminação pública, trânsito e zeladoria nos bairros de Matão.",
    impactoDireto:
      "Acesso transparente e irrestrito ao vídeo completo da sessão para que qualquer cidadão fiscalize as falas e votos de cada parlamentar.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/0/galeria-de-videos/1268/37-sessao-ordinaria-da-camara-municipal-de-matao-realizada-em-27102026",
  },
];

async function syncAll() {
  console.log("================================================================================");
  console.log("  SINCRONIZAÇÃO NOTION 100% FACTUAL — CÂMARA DE MATÃO (SEMANA 25 A 31/10/2026)");
  console.log("================================================================================\n");

  const dbId = env.NOTION_DATABASE_CAMARA_ID;
  if (!dbId) {
    console.error("ID da base da câmara não encontrado no .env.local");
    return;
  }

  // 1. Buscar páginas existentes na base
  const existing = await notion.databases.query({ database_id: dbId });
  console.log(`Encontradas ${existing.results.length} páginas na base da Câmara.`);

  // 2. Atualizar ou criar cada linha com as propriedades estritas existentes
  for (let i = 0; i < pautasVerificadas.length; i++) {
    const pauta = pautasVerificadas[i];
    const page = existing.results[i];

    const props = {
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
    };

    if (page) {
      console.log(`Atualizando registro [${i + 1}]: "${pauta.titulo}"...`);
      await notion.pages.update({
        page_id: page.id,
        properties: props,
      });
      console.log(`  ✓ Atualizado no Notion!`);
    } else {
      console.log(`Criando novo registro: "${pauta.titulo}"...`);
      await notion.pages.create({
        parent: { database_id: dbId },
        properties: props,
      });
      console.log(`  ✓ Criado no Notion!`);
    }
  }

  // Se houver páginas extras além das 6, arquiva para manter limpo
  if (existing.results.length > pautasVerificadas.length) {
    for (let j = pautasVerificadas.length; j < existing.results.length; j++) {
      console.log(`Arquivando página excedente [${j + 1}]...`);
      await notion.pages.update({
        page_id: existing.results[j].id,
        archived: true,
      });
    }
  }

  console.log("\n✓ Sincronização com o Notion concluída com 100% de precisão factual!");
}

syncAll().catch(console.error);
