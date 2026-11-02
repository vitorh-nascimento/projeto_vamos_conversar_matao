# 📋 Backlog de Histórias de Usuário (User Stories)
## Projeto: Vamos Conversar? (Matão - SP)
**Plataforma de Informação Cívica, Cultura e Juventude**  
*Documento preparado para gestão de produto, GitHub Projects e GitHub Issues.*

---

## 📌 Visão Geral do Backlog

Este documento contém o detalhamento de 5 histórias de usuário estratégicas para a evolução da plataforma comunitária **"Vamos Conversar?"** em Matão - SP.  
Todas as histórias seguem o padrão ágil da indústria (**Scrum/Kanban**), com Personas, Valores de Negócio, Critérios de Aceite em formato BDD (*Given/When/Then*), Requisitos Técnicos e Definição de Pronto (DoD).

---

### [US-01] Mural Comunitário — Galeria de Fotos, Vídeos e Depoimentos de Eventos

- **Identificador:** `US-01`
- **Épico:** Engajamento & Comunidade
- **Prioridade:** Média
- **Estimativa:** 5 Pontos de História

#### 📖 Descrição da História
> **Como** morador, jovem ou participante dos encontros na Casa Pipa e praças públicas de Matão,  
> **Quero** acessar uma página/mural com fotos, vídeos curtos e depoimentos dos eventos realizados (Clube do Livro, rodas de conversa, campeonatos de games),  
> **Para que** eu possa relembrar os momentos, ver a energia da comunidade participando e me sentir seguro e motivado a comparecer aos próximos encontros.

#### 🎯 Critérios de Aceite (BDD)
1. **Visualização de Mídia:**
   - *Dado* que um visitante acessa a página do Mural Comunitário,
   - *Quando* a página carrega,
   - *Então* deve exibir uma grade visual responsiva e fluida (estilo editorial / brutalismo suíço) com cards de eventos passados contendo foto de capa, data e local em Matão.
2. **Depoimentos da Vizinhança:**
   - *Dado* que há depoimentos de participantes cadastrados,
   - *Quando* o usuário clica ou passa o cursor sobre o card,
   - *Então* deve visualizar o relato com aspas em destaque, nome/apelido do participante e seu bairro em Matão.
3. **Reprodução e Lightbox:**
   - *Dado* que um card contém vídeo ou galeria de fotos,
   - *Quando* o usuário toca ou clica no card,
   - *Então* abre-se um modal (lightbox) com player leve sem travar em redes móveis 3G/4G e com controle de acessibilidade (`Esc` para fechar).
4. **Filtros por Categoria:**
   - Deve ser possível filtrar por categoria: `Todas`, `Clube do Livro`, `Rodas de Conversa`, `Juventude & Games`, `Ações nos Bairros`.

#### 🛠️ Especificação Técnica & Notion CMS
- **Banco de Dados no Notion:** `NOTION_DATABASE_MURAL_ID`
  - `Titulo` (Title): Nome do evento ou destaque do relato
  - `Tipo` (Select): `Foto`, `Video`, `Depoimento`
  - `Evento` (Select): `Clube do Livro`, `Roda de Conversa`, `Torneio Games`
  - `Bairro` (Rich Text ou Select): Bairro em Matão
  - `AutorDepoimento` (Rich Text): Nome do morador
  - `TextoDepoimento` (Rich Text): Citação/depoimento
  - `MidiaURL` (URL ou Files): Link da foto/vídeo no Cloudinary/Notion
  - `Data` (Date): Data do evento
  - `Publicado` (Checkbox): Aprovado pela comissão
- **Frontend:**
  - Componente `MuralGaleria.tsx` utilizando Next.js `<Image>` com suporte a WebP e proporções otimizadas para mobile.

---

### [US-02] Raio-X dos Políticos — Painel Cívico e Monitor dos Representantes de Matão

- **Identificador:** `US-02`
- **Épico:** Transparência Cívica & Fiscalização Popular
- **Prioridade:** Alta
- **Estimativa:** 8 Pontos de História

#### 📖 Descrição da História
> **Como** cidadão, trabalhador e eleitor de Matão que deseja exercer cidadania ativa e voto consciente,  
> **Quero** uma página com perfis individuais de cada vereador da Câmara e do Poder Executivo, contendo seus projetos apresentados, frequência nas sessões e posicionamento em votações,  
> **Para que** eu possa acompanhar de forma transparente, com fatos documentados e sem partidarismo ou fake news, se eles estão realmente trabalhando pelas demandas da população.

#### 🎯 Critérios de Aceite (BDD)
1. **Ficha Oficial dos Representantes:**
   - *Dado* que o usuário entra na aba de Políticos de Matão,
   - *Quando* seleciona um vereador ou prefeito,
   - *Então* deve visualizar a foto oficial, nome completo, partido, comissões que integra na Câmara e canais oficiais de contato (e-mail institucional e telefone de gabinete).
2. **Dados de Produtividade Legislativa:**
   - A página deve apresentar métricas claras e auditadas:
     - Quantidade de Projetos de Lei protocolados
     - Quantidade de Indicações e Requerimentos
     - Taxa de presença/ausência nas sessões ordinárias
3. **Rastreabilidade e Fontes Oficiais:**
   - *Dado* qualquer dado exibido sobre o parlamentar,
   - *Então* deve haver um botão claro: `Ver no Portal Oficial da Câmara`, linkando diretamente para a página correspondente em `camaramatao.sp.gov.br`.
4. **Isenção e Factualidade:**
   - A página não emitirá juízo de valor subjetivo; apenas apresentará números consolidados, status oficial das proposições e votos nominais registrados em ata.

#### 🛠️ Especificação Técnica & Notion CMS
- **Banco de Dados no Notion:** `NOTION_DATABASE_POLITICOS_ID`
  - `Nome` (Title): Nome do vereador/prefeito
  - `Cargo` (Select): `Vereador`, `Prefeito`, `Vice-Prefeito`
  - `Partido` (Select): Sigla partidária oficial
  - `FotoURL` (URL): Foto institucional oficial da Câmara
  - `Email` (Email): E-mail do gabinete oficial
  - `ProjetosApresentados` (Number)
  - `RequerimentosApresentados` (Number)
  - `FrequenciaSessoes` (Number): Percentual de presença
  - `PerfilOficialURL` (URL): Link da Câmara Municipal
- **Frontend:**
  - Rota dinâmica `app/politicos/[slug]/page.tsx` com ISR.

---

### [US-03] Radar Informativo — Guia de Fontes Confiáveis, Portais e Perfis Locais

- **Identificador:** `US-03`
- **Épico:** Educação Midiática & Combate à Desinformação
- **Prioridade:** Média
- **Estimativa:** 3 Pontos de História

#### 📖 Descrição da História
> **Como** morador de Matão frequentemente exposto a correntes sensacionalistas no WhatsApp e nas redes sociais,  
> **Quero** acessar uma página de curadoria com veículos de imprensa sérios, rádios locais, portais independentes e perfis oficiais da cidade,  
> **Para que** eu saiba exatamente onde conferir informações verídicas e aprenda critérios práticos para não cair nem espalhar boatos.

#### 🎯 Critérios de Aceite (BDD)
1. **Categorização dos Canais:**
   - As fontes devem ser organizadas em grupos claros:
     - *Fontes Oficiais & Públicas* (Câmara de Matão, Prefeitura, Diário Oficial, FATEC, Defesa Civil)
     - *Imprensa & Portais de Notícias Locais* (Veículos jornalísticos registrados)
     - *Comunicação Comunitária & Cultural* (Rádios comunitárias, coletivos, Casa Pipa)
2. **Cards Informativos de Cada Veículo:**
   - Cada card deve exibir: Logotipo/Ícone, Nome do Veículo, Cobertura Principal (ex: *Cívico*, *Geral*, *Cultura*, *Serviço Público*), Frequência de postagem e Link Direto.
3. **Guia Rápido "Pense Antes de Encaminhar":**
   - No topo ou lateral da página, deve haver um banner educativo com 4 passos simples:
     1. Conferir a data da matéria.
     2. Buscar o documento primário (Diário Oficial ou ata).
     3. Checar se portais sérios da cidade também noticiaram.
     4. Evitar repassar áudios apócrifos sem assinatura.

#### 🛠️ Especificação Técnica
- Configuração estática em `lib/fontes-confiaveis.ts` ou gerenciada via Notion.
- Design com layout de diretório limpo e tipografia de alto contraste.

---

### [US-04] Skill de Jornalismo Cívico — Auditoria Factual e Redação Automatizada com Fontes Primárias

- **Identificador:** `US-04`
- **Épico:** Inteligência Cívica & Automação Editorial
- **Prioridade:** Alta
- **Estimativa:** 5 Pontos de História

#### 📖 Descrição da História
> **Como** curador editorial do coletivo "Vamos Conversar?",  
> **Quero** uma skill especializada de IA no agente (`jornalismo-civico`) para analisar projetos de lei, atas e diários oficiais de Matão e redigir resumos sem viés político,  
> **Para que** as publicações do site e das redes sociais sejam produzidas de forma ágil, com 100% de precisão documental e em linguagem direta que qualquer cidadão entenda.

#### 🎯 Critérios de Aceite (BDD)
1. **Extração de Fontes Primárias:**
   - *Dado* um link ou texto de Projeto de Lei, Indicação ou Ata da Câmara de Matão,
   - *Quando* o agente processa a solicitação com a skill ativada,
   - *Então* ele deve extrair obrigatoriamente: Número do documento, Autoria, Data de protocolo, Status de tramitação e URL do PDF original.
2. **Tradução do 'Juridiquês':**
   - A matéria redigida deve converter termos técnicos arcaicos (ex: *"deferimento"*, *"subscreve"*, *"neoplasia"*) para linguagem acessível, mantendo estrita fidelidade aos fatos.
3. **Checagem de Fatos Obrigatória (Anti-Sensacionalismo):**
   - O agente deve barrar qualquer afirmação que não conste explicitamente no documento oficial.
   - Deve sinalizar claramente se um pedido é apenas uma **Indicação** (sugestão ao prefeito, sem força de lei) ou se é uma **Lei sancionada**.
4. **Formatação Pronta para o Notion:**
   - A saída deve vir formatada com: Título objetivo, Resumo Cívico de 2 frases, Tópicos com detalhes, Fonte Primária com link e Tags do tema.

#### 🛠️ Especificação Técnica
- Criação do diretório `.agents/skills/jornalismo-civico/SKILL.md`.
- Roteiro de checagem com 6 perguntas de auditoria jornalística (Quem, O quê, Onde, Quando, Por quê, Qual o número do processo oficial).

---

### [US-05] Central de Vídeos Cívicos — 'Minuto Cívico' e Transmissões em Formato Ágil

- **Identificador:** `US-05`
- **Épico:** Mídia & Acessibilidade Audiovisual
- **Prioridade:** Média
- **Estimativa:** 5 Pontos de História

#### 📖 Descrição da História
> **Como** cidadão ou estudante de Matão que passa a maior parte do tempo no celular e prefere consumir vídeos curtos,  
> **Quero** uma seção de vídeos com recortes comentados das sessões da Câmara, pílulas informativas de 1 minuto ("Minuto Cívico") e gravações das rodas de conversa,  
> **Para que** eu possa me informar de maneira dinâmica sem precisar ler relatórios longos ou assistir a 3 horas ininterruptas de sessão plenária.

#### 🎯 Critérios de Aceite (BDD)
1. **Player Otimizado Mobile-First:**
   - *Dado* que um morador acessa a aba de Vídeos pelo celular,
   - *Quando* rola pela página,
   - *Então* os vídeos carregam em formato responsivo (16:9 para transmissões horizontais e 9:16 para pílulas verticais no estilo Shorts/Reels).
2. **Performance Sem Lentidão:**
   - O player não deve sobrecarregar a página inicial: deve utilizar carregamento sob demanda (`lite-youtube-embed` ou poster estático antes do play).
3. **Metadados e Contextualização:**
   - Cada vídeo deve ter: Título do recorte, Tema (ex: *Saúde*, *Asfalto*, *Cultura*), Duração, Data e Link para a sessão original completa da TV Câmara Matão.
4. **Capítulos & Timestamps:**
   - Para sessões completas, deve haver marcadores com os tópicos debatidos para o cidadão pular direto para o ponto de seu interesse.

#### 🛠️ Especificação Técnica
- Componente `VideosSection.tsx` ou rota `app/videos/page.tsx`.
- Propriedade no Notion CMS para gerenciar IDs dos vídeos do YouTube (`YouTubeId`, `VerticalFormat: Boolean`, `Tema`, `DataSessao`).

---

## 📋 Definição de Pronto (Definition of Done - DoD)
Para que qualquer uma dessas histórias seja considerada concluída quando for desenvolvida:
1. [ ] Código implementado no Next.js com TypeScript estrito sem erros de tipagem.
2. [ ] Totalmente responsivo para smartphones (viewport a partir de 360px) e desktops.
3. [ ] Integrado com a respectiva tabela do Notion CMS com suporte a fallback de dados locais.
4. [ ] Sem links quebrados ou fontes secundárias duvidosas.
5. [ ] Passando com sucesso nos testes automatizados (`run-tests.js`).
6. [ ] Build de produção (`next build`) executado com saída 0.
