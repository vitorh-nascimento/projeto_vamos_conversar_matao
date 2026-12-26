# Vamos Conversar? — Matão - SP
> **Aplicação Web Oficial & Headless CMS para a Iniciativa Comunitária Popular de Matão (SP)**  
> *Política, História, Clube do Livro e Cultura Jovem em linguagem acessível e transparente.*

---

## 🌟 Visão Geral

O **"Vamos Conversar?"** é um coletivo autônomo sediado em **Matão - SP** que promove a ocupação de espaços públicos, debates sobre as decisões da Câmara de Vereadores, clube do livro na **Casa Pipa** e atividades culturais e de eSports (Free Fire) para a juventude da cidade.

Esta plataforma web foi desenvolvida com **Next.js (App Router)**, **Tailwind CSS** e **Notion SDK (`@notionhq/client`)**, operando sob a filosofia de design **Editorial Cívico / Swiss Brutalism Suave** (Preto profundo `#0A0A0A`, Vermelho Manifesto `#DC2626` e Branco Puro `#FFFFFF`).

---

## 📱 Destaques Mobile-First & Desktop

- **Mobile Ergonomics**: Áreas de clique confortáveis (mínimo de 44x44px), navegação por drawer responsiva, tipografia fluida (`text-3xl sm:text-6xl md:text-7xl`) e zero quebras horizontais de viewport.
- **Desktop Otimizado**: Grid de 2 a 3 colunas, cards em alto contraste inspirados no layout de fanzines e transparência pública, cards 3D para o livro do mês e mapas com coordenadas geográficas de Matão.
- **Ultra-Rápido & ISR**: Incremental Static Regeneration com `revalidate = 3600` (revalidação estática horária) e rota para webhook on-demand (`/api/revalidate`), garantindo carregamento instantâneo em conexões móveis 3G/4G.
- **Sem dados inventados**: Se o Notion não estiver configurado, falhar ou estiver vazio, o site publicado mostra "Sem dados no momento". Os exemplos de `lib/mock-data.ts` aparecem somente em desenvolvimento, sem Notion configurado, e com um aviso.

---

## 🏛️ Esquemas das Tabelas do Notion

Para sincronizar suas pautas e eventos diretamente pelo Notion, crie três bancos de dados (Databases) no seu workspace do Notion com as seguintes propriedades:

### 1. Tabela da Câmara Municipal (`NOTION_DATABASE_CAMARA_ID`)
| Propriedade | Tipo no Notion | Descrição / Exemplo |
| :--- | :--- | :--- |
| `Titulo` | **Title** | Nome da pauta (ex: *Resumo da Câmara: Linhas de Ônibus*) |
| `Data` | **Date** | Data da sessão dos vereadores |
| `Tema` | **Select** | *Saúde*, *Transporte*, *Educação*, *Cultura*, *Meio Ambiente* |
| `Resumo` | **Rich Text** | Tradução didática do impacto das decisões para a população |
| `Status` | **Select** | *Em Votação*, *Aprovado*, *Arquivado* |
| `LinkOficial` | **URL** | Link para a ata ou transmissão oficial no portal da câmara |

### 2. Tabela do Clube de Leitura (`NOTION_DATABASE_LIVROS_ID`)
| Propriedade | Tipo no Notion | Descrição / Exemplo |
| :--- | :--- | :--- |
| `Livro` | **Title** | Título do livro (ex: *As Veias Abertas da América Latina*) |
| `Autor` | **Rich Text** | Nome do autor (ex: *Eduardo Galeano*) |
| `CicloAtual` | **Checkbox** | Marque `true` para o livro atualmente em debate |
| `LeituraSugerida` | **Rich Text** | Capítulos da quinzena/mês (ex: *Capítulos 1 e 2*) |
| `PerguntasNorteadoras` | **Rich Text** | Questões norteadoras separadas por linha para o debate |
| `DataEncontro` | **Date** | Data e horário do próximo encontro |
| `Local` | **Rich Text** | Opcional. Local do encontro (ex: *Casa Pipa*) |
| `Sinopse` | **Rich Text** | Opcional. Sinopse do livro |

### 3. Tabela de Eventos & Ações Comunitárias (`NOTION_DATABASE_EVENTOS_ID`)
| Propriedade | Tipo no Notion | Descrição / Exemplo |
| :--- | :--- | :--- |
| `Nome` | **Title** | Título da ação (ex: *Torneio Free Fire + Debate Juventude*) |
| `Local` | **Rich Text** | Local (ex: *Espaço Cultural Casa Pipa*, *Praça Central*) |
| `DataHora` | **Date** | Horário e data do evento |
| `Categoria` | **Select** | *Clube do Livro*, *Roda de Conversa*, *Campeonato/Cultura Jovem* |
| `LinkInscricao` | **URL** | Link para grupo do WhatsApp ou formulário |

### 4. Tabela de Sugestões da Comunidade (`NOTION_DATABASE_SUGESTOES_ID`)
| Propriedade | Tipo no Notion | Descrição / Exemplo |
| :--- | :--- | :--- |
| `Titulo` | **Title** | Título formatado (ex: *[Vila Santa Cruz] Ônibus nos fins de semana*) |
| `Bairro` | **Rich Text** ou **Select** | Bairro do morador em Matão (ex: *Jardim Paraíso*, *Villa Flora*, *Centro*) |
| `Mensagem` | **Rich Text** | Relato detalhado do morador ou indicação do livro |
| `Tipo` | **Select** | *Pauta Câmara* ou *Clube do Livro* |
| `Status` | **Select** | *Novo*, *Em Análise*, *Atendido* |
| `Data` | **Date** | Data em que a sugestão foi enviada |

---

## ⚙️ Variáveis de Ambiente (`.env.local`)

Copie o arquivo de exemplo:
```bash
cp .env.example .env.local
```

Preencha os valores:
```env
# Token secreto gerado em notion.so/my-integrations
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# IDs dos bancos de dados (encontrados na URL de cada tabela do Notion)
NOTION_DATABASE_CAMARA_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_LIVROS_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_EVENTOS_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_SUGESTOES_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Links de engajamento da comunidade de Matão
NEXT_PUBLIC_WHATSAPP_URL=https://chat.whatsapp.com/BI41fpXjFJ79IrVGn5u9cm
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/vamosconversar.matao

# Segredo exigido por POST /api/revalidate (ex.: openssl rand -hex 32)
REVALIDATION_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Limpeza diária das sugestões (ver abaixo)
CRON_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
LIMPEZA_SUGESTOES_ATIVA=
```

> **Nota:** Lembre-se de conceder acesso aos bancos de dados à sua integração no Notion (**Connections > Connect to...**).

---

## 🚀 Como Executar Localmente

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000` no seu navegador ou celular.

### 3. Build de produção
```bash
npm run build
npm start
```

### 4. Verificações
```bash
npm run lint
npm run typecheck
npm test   # usa um Notion simulado e o Microsoft Edge instalado
```

---

## 🛡️ Limite de Envios em `/api/sugerir-pauta`

O código aceita até 10 envios por IP a cada 10 minutos, mas essa contagem fica na memória de cada instância. Para valer entre as instâncias da Vercel, crie a regra no painel do projeto (disponível em todos os planos):

1. **Firewall** > **Configure** > **+ New Rule**. Nome: `limite-sugestoes`.
2. **If**: `Request Path`, `Equals`, `/api/sugerir-pauta`.
3. **Then**: `Rate Limit`. Se abrir o aviso de preços, leia e clique em **Continue**.
4. `Fixed Window`, **Time Window** de 600 segundos, **Request Limit** 10, chave `IP`, ação `Too Many Requests (429)`.
5. **Save Rule** > **Review Changes** > **Publish**. Sem o **Publish**, a regra não vale.

A lista de bairros fica em `lib/bairros.ts`.

O responsável, o prazo de guarda e o contato do aviso de privacidade ficam em `lib/privacidade.ts`. O prazo é o mesmo usado pela limpeza diária.

---

## 🧹 Limpeza Diária das Sugestões

A Vercel chama `/api/cron/limpar-sugestoes` uma vez por dia (`vercel.json`), entre 6h e 6h59 UTC (3h em Matão). A rota move para a lixeira do Notion as páginas da base de sugestões criadas há mais dias que `PRAZO_DIAS` (`lib/privacidade.ts`), seja qual for o `Status`. Nenhuma outra base é tocada.

- `CRON_SECRET`: sem ele, a rota recusa todas as chamadas (503). Segredo ausente ou errado recebe 401.
- `LIMPEZA_SUGESTOES_ATIVA`: só com o valor `1` a rota apaga. Sem isso, ela apenas conta.
- A conexão do Notion precisa da permissão **Update content** para mover páginas. A simulação não testa isso.
- `?simular=1`: apenas conta, mesmo com a limpeza ativa.

Os logs e a resposta trazem só quantidades e códigos de erro. A lixeira do Notion ainda guarda as páginas por um tempo antes da exclusão definitiva.

```bash
curl "http://localhost:3000/api/cron/limpar-sugestoes?simular=1" \
  -H "Authorization: Bearer $CRON_SECRET"
```

---

## ⚡ Revalidação Sob Demanda (Webhook Notion)

Para atualizar a página inicial sem esperar o ciclo de 1 hora do ISR:
```bash
curl -X POST "http://localhost:3000/api/revalidate" \
  -H "x-revalidation-secret: $REVALIDATION_SECRET"
```

A rota exige a variável `REVALIDATION_SECRET` e aceita só `POST`. Sem a variável, ela recusa todas as chamadas (503). Segredo ausente, errado ou enviado no endereço (`?secret=`) recebe 401.

---

## 📍 Coletivo Vamos Conversar?
*Matão - SP • Brasil (21°36'S 48°21'W)*  
Sede de debates: **Espaço Cultural Casa Pipa** e praças públicas da cidade.
