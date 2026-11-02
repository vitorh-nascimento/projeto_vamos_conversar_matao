/**
 * Script para cadastrar automaticamente as 5 Histórias de Usuário como GitHub Issues
 * Repositório: vitorh-nascimento/projeto_vamos_conversar_matao
 * 
 * Como usar:
 *   node scripts/create-github-issues.js SEU_GITHUB_PERSONAL_ACCESS_TOKEN
 */

const https = require("https");
const fs = require("fs");
const path = require("path");

const token = process.argv[2] || process.env.GITHUB_TOKEN;
const repo = "vitorh-nascimento/projeto_vamos_conversar_matao";

if (!token) {
  console.log("ℹ️  Dica: Para postar as histórias diretamente no seu GitHub como Issues reais:");
  console.log("   node scripts/create-github-issues.js SEU_GITHUB_TOKEN");
  console.log("\nEnquanto isso, todas as histórias estão documentadas e salvas em docs/historias-de-usuario-backlog.md!");
  process.exit(0);
}

const stories = [
  {
    title: "[US-01] Mural Comunitário — Galeria de Fotos, Vídeos Curtos e Depoimentos dos Eventos",
    body: `### 📖 Descrição
**Como** morador, jovem ou participante dos encontros na Casa Pipa e praças públicas de Matão,  
**Quero** acessar uma página/mural com fotos, vídeos e depoimentos das rodas de conversa e eventos passados,  
**Para que** eu possa relembrar os momentos, ver a energia da comunidade e me sentir motivado a comparecer.

### 🎯 Critérios de Aceite
- [ ] Grade visual responsiva estilo brutalismo suíço com fotos e vídeos dos encontros
- [ ] Cards de depoimento com citação em destaque, autor e bairro em Matão
- [ ] Modal lightbox para visualização ampliada e player leve de vídeo sem travamentos
- [ ] Filtro por categoria (Clube do Livro, Roda de Conversa, Juventude & Games)
- [ ] Integração com tabela de eventos/mural no Notion CMS`,
    labels: ["enhancement", "user-story", "comunidade"],
  },
  {
    title: "[US-02] Raio-X dos Políticos — Painel de Transparência e Checagem dos Representantes de Matão",
    body: `### 📖 Descrição
**Como** cidadão, trabalhador e eleitor de Matão que deseja exercer cidadania ativa e voto consciente,  
**Quero** uma página com perfis individuais de cada vereador da Câmara e do Poder Executivo,  
**Para que** eu possa acompanhar com dados oficiais e sem fake news o trabalho de quem foi eleito.

### 🎯 Critérios de Aceite
- [ ] Ficha com foto oficial, partido, comissões e contatos oficiais de cada vereador
- [ ] Métricas legislativas auditadas: Projetos de Lei, Indicações, Requerimentos e frequência nas sessões
- [ ] Botão obrigatório com link direto para a fonte primária em camaramatao.sp.gov.br
- [ ] Busca e filtro por partido, comissão ou bairro de atuação`,
    labels: ["enhancement", "user-story", "transparência"],
  },
  {
    title: "[US-03] Radar Informativo — Guia de Fontes Confiáveis, Portais e Perfis Locais",
    body: `### 📖 Descrição
**Como** morador de Matão frequentemente exposto a boatos no WhatsApp e redes sociais,  
**Quero** acessar uma página de recomendação com veículos de imprensa sérios, rádios locais e canais oficiais,  
**Para que** eu saiba onde conferir notícias verídicas e aprenda a identificar desinformação.

### 🎯 Critérios de Aceite
- [ ] Diretório categorizado: Fontes Oficiais/Públicas, Imprensa Independente, Mídias Comunitárias
- [ ] Cards informativos com nome, foco editorial, frequência e link oficial
- [ ] Seção educativa 'Pense Antes de Encaminhar' com checklist de 4 passos contra boatos
- [ ] Canal para moradores sugerirem veículos e perfis sérios da cidade`,
    labels: ["enhancement", "user-story", "educacao-midiatica"],
  },
  {
    title: "[US-04] Skill de Jornalismo Cívico — Auditoria Factual e Redação com Fontes Primárias",
    body: `### 📖 Descrição
**Como** curador editorial do coletivo 'Vamos Conversar?',  
**Quero** uma skill especializada de IA no agente ('jornalismo-civico') para analisar matérias, atas e leis da cidade,  
**Para que** os resumos cívicos sejam produzidos com 100% de rigor factual, sem 'juridiquês' e sem sensacionalismo.

### 🎯 Critérios de Aceite
- [ ] Leitura e validação de documentos primários (Diário Oficial de Matão - DOEM e atas da Câmara)
- [ ] Checklist obrigatório de auditoria (Autor, número do processo, status, link do documento oficial)
- [ ] Eliminação de sensacionalismo e tradução de termos jurídicos arcaicos para linguagem acessível
- [ ] Formatação automática pronta para publicação no Notion CMS`,
    labels: ["enhancement", "user-story", "skills-ia"],
  },
  {
    title: "[US-05] Central de Vídeos Cívicos — 'Minuto Cívico' e Transmissões em Formato Ágil",
    body: `### 📖 Descrição
**Como** cidadão ou estudante de Matão que passa a maior parte do tempo no celular e prefere vídeos curtos,  
**Quero** uma seção de vídeos com recortes comentados das sessões e pílulas informativas de 1 minuto,  
**Para que** eu possa me informar de maneira dinâmica sem precisar assistir a 3 horas de sessão plenária.

### 🎯 Critérios de Aceite
- [ ] Feed responsivo mobile-first com suporte a vídeos verticais (Shorts/Reels) e horizontais
- [ ] Carregamento leve e sob demanda (sem travar a página inicial)
- [ ] Metadados completos: tema, duração, data e link para a íntegra na TV Câmara
- [ ] Marcadores de capítulos com os principais momentos debatidos`,
    labels: ["enhancement", "user-story", "audiovisual"],
  },
];

async function criarIssue(story) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      title: story.title,
      body: story.body,
      labels: story.labels,
    });

    const req = https.request(
      `https://api.github.com/repos/${repo}/issues`,
      {
        method: "POST",
        headers: {
          "User-Agent": "VamosConversar-Matao-Agent",
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        let responseData = "";
        res.on("data", (chunk) => (responseData += chunk));
        res.on("end", () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            const data = JSON.parse(responseData);
            console.log(`✓ Issue criada com sucesso: #${data.number} - "${data.title}"`);
            console.log(`  Link: ${data.html_url}`);
            resolve(data);
          } else {
            console.error(`✗ Erro (${res.statusCode}):`, responseData);
            resolve(null);
          }
        });
      }
    );

    req.on("error", (e) => reject(e));
    req.write(payload);
    req.end();
  });
}

async function main() {
  console.log(`🚀 Criando 5 Histórias de Usuário no repositório ${repo}...\n`);
  for (const story of stories) {
    await criarIssue(story);
  }
  console.log("\n🎉 Todas as histórias foram processadas!");
}

main().catch(console.error);
