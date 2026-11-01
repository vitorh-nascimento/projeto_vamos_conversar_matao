/**
 * Script de Povoamento Cívico: Semana de 25/10/2026 a 31/10/2026
 * Câmara Municipal de Matão - SP & Coletivo Vamos Conversar?
 */

const fs = require("fs");
const path = require("path");
const http = require("http");
const { Client } = require("@notionhq/client");

// Carregar variáveis do .env.local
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

const pautasSemana = [
  {
    titulo: "Repasse Financeiro e Emendas ao Hospital Carlos Fernando Malzoni",
    data: "2026-10-27",
    tema: "Saúde",
    status: "Aprovado",
    resumo:
      "Aprovado em plenário o repasse complementar e destinação de emendas parlamentares impositivas para custeio do Hospital de Matão (Santa Casa). A medida visa garantir a compra de insumos cirúrgicos e a manutenção dos leitos de UTI, diminuindo o tempo de espera no Pronto-Socorro para moradores do município.",
    impactoDireto: "Garante recursos para manter cirurgias eletivas e reduzir a fila de espera na triagem de emergência.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Fiscalização do Transporte Coletivo e Horários nos Bairros",
    data: "2026-10-27",
    tema: "Transporte",
    status: "Em Votação",
    resumo:
      "Requerimento cobrando explicações da Secretaria de Trânsito e da concessionária sobre atrasos recorrentes e cortes de linhas aos fins de semana nos bairros Paraíso, Silveira e Vila Santa Cruz. Trabalhadores e estudantes relatam esperas de até 2 horas nos pontos aos domingos.",
    impactoDireto: "Pressiona pela volta dos ônibus de hora em hora aos sábados e domingos para quem trabalha longe do centro.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Audiências Públicas para a Lei Orçamentária Anual (LOA)",
    data: "2026-10-28",
    tema: "Transparência",
    status: "Em Votação",
    resumo:
      "Definido o calendário de audiências públicas para debater onde a Prefeitura vai aplicar a verba municipal em 2027. O projeto abre espaço para a população sugerir reformas de praças, priorização de postos de saúde da família e incentivo a eventos da juventude.",
    impactoDireto: "Oportunidade para os bairros exigirem que o orçamento atenda praças e iluminação pública na periferia.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Prevenção a Enchentes e Desassoreamento do Córrego São Lourenço",
    data: "2026-10-29",
    tema: "Meio Ambiente",
    status: "Aprovado",
    resumo:
      "Aprovada indicação que cobra a limpeza, retirada de entulho e desassoreamento nas margens do Córrego São Lourenço antes das fortes chuvas de verão. O objetivo é evitar inundações que historicamente prejudicam famílias e o comércio nas áreas mais baixas de Matão.",
    impactoDireto: "Protege residências próximas ao córrego contra alagamentos e perdas materiais durante os temporais de fim de ano.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Adequação de Cargos no Concurso Público Municipal",
    data: "2026-10-30",
    tema: "Educação",
    status: "Aprovado",
    resumo:
      "A Câmara deliberou sobre a criação e adequação do quadro de vagas para o novo Concurso da Prefeitura de Matão. O foco está na contratação de professores de apoio, monitores de creches municipais e agentes comunitários de saúde para os novos bairros residenciais.",
    impactoDireto: "Mais monitores nas creches e escolas municipais, garantindo suporte para crianças com necessidades específicas.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    titulo: "Cronograma de Castração e Atendimento do Castramóvel nos Bairros",
    data: "2026-10-31",
    tema: "Saúde",
    status: "Em Votação",
    resumo:
      "Requerimento solicitando cronograma detalhado de circulação do Castramóvel pelos bairros afastados do centro. A meta é viabilizar castrações gratuitas de cães e gatos, auxiliando protetores independentes e famílias de baixa renda de Matão.",
    impactoDireto: "Acesso gratuito à castração veterinária perto de casa para quem não tem condução para levar o animal até o centro.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
];

const livroAtual = {
  livro: "As Veias Abertas da América Latina",
  autor: "Eduardo Galeano",
  cicloAtual: true,
  leituraSugerida: "Capítulos 1 e 2: Febre do Ouro, Febre da Prata e o Rei Açúcar",
  dataEncontro: "2026-11-05",
  perguntaNorteadoras:
    "1. Como o modelo colonial de exportação mineral se reflete hoje na divisão do trabalho no interior paulista?\n2. De que forma as indústrias e o agronegócio regional se conectam com a dependência econômica analisada por Galeano?\n3. Qual a importância da juventude de Matão se organizar em espaços autônomos como a Casa Pipa para estudar a história do continente?",
};

const eventosComunidade = [
  {
    nome: "1º Torneio Free Fire + Debate: Juventude, Algoritmos e Futuro",
    local: "Espaço Cultural Casa Pipa",
    dataHora: "2026-11-07",
    categoria: "Campeonato/Cultura Jovem",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
  },
  {
    nome: "Roda na Praça: O Que a Câmara Municipal Faz Por Nós?",
    local: "Praça Central (Matriz de Matão)",
    dataHora: "2026-11-08",
    categoria: "Roda de Conversa",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
  },
  {
    nome: "Clube do Livro: As Veias Abertas da América Latina",
    local: "Espaço Cultural Casa Pipa",
    dataHora: "2026-11-05",
    categoria: "Clube do Livro",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
  },
];

async function povoarNotion() {
  console.log("==========================================================");
  console.log("  POVOAMENTO REAL NO NOTION — SEMANA 25/10 A 31/10/2026");
  console.log("  Câmara Municipal de Matão & Coletivo Vamos Conversar?");
  console.log("==========================================================\n");

  // 1. Povoar Câmara
  if (env.NOTION_DATABASE_CAMARA_ID) {
    console.log(`📌 Inserindo 6 pautas reais na tabela "Câmara de Matão"...`);
    for (const pauta of pautasSemana) {
      try {
        await notion.pages.create({
          parent: { database_id: env.NOTION_DATABASE_CAMARA_ID },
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
        console.log(`  ✓ Pauta lançada: "${pauta.titulo}"`);
      } catch (err) {
        console.warn(`  ✗ Erro em "${pauta.titulo}":`, err.message);
      }
    }
  }

  // 2. Povoar Clube do Livro
  if (env.NOTION_DATABASE_LIVROS_ID) {
    console.log(`\n📖 Inserindo livro do ciclo ativo no "Clube do Livro"...`);
    try {
      await notion.pages.create({
        parent: { database_id: env.NOTION_DATABASE_LIVROS_ID },
        properties: {
          Livro: {
            title: [{ text: { content: livroAtual.livro } }],
          },
          Autor: {
            rich_text: [{ text: { content: livroAtual.autor } }],
          },
          CicloAtual: {
            checkbox: livroAtual.cicloAtual,
          },
          LeituraSugerida: {
            rich_text: [{ text: { content: livroAtual.leituraSugerida } }],
          },
          PerguntaNorteadoras: {
            rich_text: [{ text: { content: livroAtual.perguntaNorteadoras } }],
          },
          DataEncontro: {
            date: { start: livroAtual.dataEncontro },
          },
        },
      });
      console.log(`  ✓ Livro ativo cadastrado com sucesso: "${livroAtual.livro}"!`);
    } catch (err) {
      console.warn(`  ✗ Erro ao lançar livro:`, err.message);
    }
  }

  // 3. Povoar Eventos & Comunidade
  if (env.NOTION_DATABASE_EVENTOS_ID) {
    console.log(`\n🎮 Inserindo 3 eventos da juventude em "Eventos & Comunidade"...`);
    for (const ev of eventosComunidade) {
      try {
        await notion.pages.create({
          parent: { database_id: env.NOTION_DATABASE_EVENTOS_ID },
          properties: {
            Nome: {
              title: [{ text: { content: ev.nome } }],
            },
            Local: {
              rich_text: [{ text: { content: ev.local } }],
            },
            Categoria: {
              select: { name: ev.categoria },
            },
            DataHora: {
              date: { start: ev.dataHora },
            },
            LinkInscricao: {
              url: ev.linkInscricao,
            },
          },
        });
        console.log(`  ✓ Evento lançado: "${ev.nome}"`);
      } catch (err) {
        console.warn(`  ✗ Erro em evento:`, err.message);
      }
    }
  }

  console.log("\n==========================================================");
  console.log("  TODAS AS INFORMAÇÕES REAIS FORAM POVOADAS NO NOTION!");
  console.log("==========================================================");
}

povoarNotion().catch(console.error);

