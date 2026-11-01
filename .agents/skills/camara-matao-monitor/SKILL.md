---
name: camara-matao-monitor
description: >-
  Use this skill to monitor the official portal of Câmara Municipal de Matão (camaramatao.sp.gov.br),
  extract legislative bills, requerimentos, voting sessions, translate them into accessible citizen language
  (sem juridiquês), and generate daily/weekly reports or insert them directly into the Notion CMS database.
---

# Câmara Municipal de Matão — Monitor Cívico & Publicação no Notion

Esta skill orienta o monitoramento contínuo das atividades legislativas da **Câmara Municipal de Matão - SP**, a tradução didática dos projetos para a linguagem do cotidiano do morador e a exportação direta para a base de dados do Notion.

## 🎯 Objetivos da Skill

1. **Monitorar:** Acompanhar pautas das sessões ordinárias/extraordinárias, projetos de lei e requerimentos em [camaramatao.sp.gov.br](https://www.camaramatao.sp.gov.br).
2. **Traduzir:** Converter o juridiquês legislativo em linguagem popular clara, focada no impacto prático na vida de quem mora nos bairros de Matão (transporte, postos de saúde, praças, orçamento, etc.).
3. **Formatar:** Estruturar cada pauta de acordo com o esquema da tabela do Notion do projeto "Vamos Conversar?".
4. **Publicar:** Gerar relatórios diários em Markdown e/ou publicar diretamente no Notion via API.

---

## 🛠️ Procedimento Passo a Passo

### Passo 1: Executar o Monitor Cívico
Execute o script utilitário incluído na skill para buscar as pautas mais recentes:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
node .agents/skills/camara-matao-monitor/scripts/scrape-camara.js --dry-run
```

* Se usar a flag `--dry-run`, o script gera um relatório em Markdown com as pautas traduzidas para revisão antes de publicar.
* Se rodar sem a flag `--dry-run`, o script insere automaticamente os novos registros na base de dados `NOTION_DATABASE_CAMARA_ID` utilizando a chave `NOTION_API_KEY` do `.env.local`.

---

### Passo 2: Diretrizes de Tradução Didática (Popular)

Ao redigir o campo `Resumo` e classificar a pauta, aplique as regras:

1. **Título (`Titulo`)**: Deve ser direto e autoexplicativo (ex: *"Resumo da Câmara: Falta de Ônibus no Bairro Paraíso"* em vez de *"Requerimento nº 412/2026 sobre concessionária"*).
2. **Tema (`Tema`)**: Classifique estritamente entre:
   - `Transporte`
   - `Saúde`
   - `Educação`
   - `Cultura`
   - `Meio Ambiente`
   - `Habitação`
   - `Transparência`
   - `Infraestrutura`
3. **Status (`Status`)**:
   - `Em Votação`: Pautas que entrarão na ordem do dia da próxima sessão.
   - `Aprovado`: Projetos já sancionados ou requerimentos deferidos em plenário.
   - `Arquivado`: Propostas rejeitadas ou retiradas de pauta.
4. **Resumo Cidadão (`Resumo`)**:
   - Responda em no máximo 3 parágrafos curtos:
     - *O que está sendo votado?*
     - *Qual vereador ou comissão propôs?*
     - *Como isso mexe no bolso, no ônibus ou no atendimento da população de Matão?*
5. **Link Oficial (`LinkOficial`)**: URL direta da sessão, ata ou do projeto no portal `camaramatao.sp.gov.br`.

---

## 📊 Estrutura de Saída para o Notion

```json
{
  "Titulo": "Transporte Coletivo: Redução de Linhas no Final de Semana",
  "Data": "2026-11-01",
  "Tema": "Transporte",
  "Status": "Em Votação",
  "Resumo": "Vereadores discutem requerimento que exige da empresa de ônibus a volta dos horários das linhas 02 e 05 aos domingos nos bairros periféricos de Matão...",
  "LinkOficial": "https://www.camaramatao.sp.gov.br/materia/12345"
}
```

