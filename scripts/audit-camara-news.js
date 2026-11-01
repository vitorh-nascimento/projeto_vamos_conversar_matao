const https = require("https");

const urls = [
  {
    id: "9035",
    url: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9035/chuvas-e-calor-acendem-alerta-e-vereador-cobra-acoes-preventivas-contra-a-dengue/",
  },
  {
    id: "9042",
    url: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9042/dezembro-caramelo-busca-incentivar-adocao-de-animais-sem-raca-definida/",
  },
  {
    id: "9044",
    url: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9044/certificado-educador-paulo-freire-reconhece-tres-professores-da-rede-municipal/",
  },
  {
    id: "9043",
    url: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9043/camara-homenageia-a-pequena-liz-mendes-com-denominacao-de-avenida-no-villa-flora/",
  },
  {
    id: "9034",
    url: "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9034/camara-recebe-exposicao-cultura-de-paz-com-trabalhos-de-alunos-do-projeto-sos-cidadania/",
  },
];

function fetchNews(item) {
  return new Promise((resolve) => {
    https.get(item.url, (res) => {
      let data = "";
      res.on("data", (c) => (data += c));
      res.on("end", () => {
        // Encontrar o título real
        const titleMatch = data.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
        const h2Match = data.match(/<h2[^>]*>([\s\S]*?)<\/h2>/gi) || [];
        
        // Procurar parágrafos
        const pMatch = data.match(/<p[^>]*>([\s\S]*?)<\/p>/gi) || [];
        const cleanParagraphs = pMatch
          .map(p => p.replace(/<[^>]+>/g, "").trim())
          .filter(p => p.length > 50 && !p.includes("JavaScript"));

        resolve({
          id: item.id,
          url: item.url,
          h1: titleMatch.map(h => h.replace(/<[^>]+>/g, "").trim()),
          h2: h2Match.map(h => h.replace(/<[^>]+>/g, "").trim()),
          cleanParagraphs: cleanParagraphs.slice(0, 3)
        });
      });
    }).on("error", (e) => resolve({ id: item.id, error: e.message }));
  });
}

async function run() {
  for (const item of urls) {
    const res = await fetchNews(item);
    console.log(`\n================== NOTÍCIA ${res.id} ==================`);
    console.log("H1:", res.h1);
    console.log("H2:", res.h2);
    console.log("PARÁGRAFOS:", res.cleanParagraphs);
  }
}

run();
