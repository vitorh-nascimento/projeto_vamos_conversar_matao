---
name: site-maintenance-update
description: >-
  Use this skill when performing maintenance, updating npm packages, triggering on-demand
  ISR cache revalidations (/api/revalidate), synchronizing Notion databases, or deploying
  updates to production for the "Vamos Conversar?" platform.
---

# Manutenção e Atualização — Vamos Conversar? (Matão - SP)

Esta skill reúne as rotinas de manutenção contínua, limpeza de cache estático (ISR) e publicação de novos ciclos comunitários.

## 🔄 Revalidação Imediata do Cache (ISR)

O site é pré-renderizado estaticamente para garantir carregamento instantâneo no celular. Por padrão, ele revalida a cada 1 hora (`revalidate = 3600`).

Para forçar a atualização imediata assim que você cadastrar uma nova pauta ou livro no Notion:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
# exige a variável REVALIDATION_SECRET, com o mesmo valor do site
node .agents/skills/site-maintenance-update/scripts/trigger-revalidate.js
```

Ou via chamada HTTP direta:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/revalidate" -Method Post -Headers @{ "x-revalidation-secret" = $env:REVALIDATION_SECRET }
```

---

## 📚 Como Abrir um Novo Ciclo do Clube do Livro no Notion

1. Abra a base de dados **Clube do Livro** no Notion.
2. Desmarque a caixa `CicloAtual` do livro anterior.
3. Crie uma nova linha com:
   * **Livro**: Nome da nova obra (ex: *"Quarto de Despejo"*).
   * **Autor**: Nome do(a) autor(a) (ex: *"Carolina Maria de Jesus"*).
   * **CicloAtual**: Marque como ativo (`true`).
   * **LeituraSugerida**: Capítulos da quinzena.
   * **PerguntasNorteadoras**: 3 a 5 perguntas reflexivas para o debate na Casa Pipa (uma por linha).
   * **DataEncontro**: Data e horário do próximo encontro.
4. Acione a revalidação de cache ou aguarde o ciclo de 1 hora.

---

## 🎮 Como Cadastrar um Novo Evento da Juventude no Notion

1. Abra a base **Eventos & Comunidade** no Notion.
2. Adicione uma linha:
   * **Nome**: Título chamativo (ex: *"2º Torneio Free Fire + Roda Democracia"*).
   * **Local**: Local físico em Matão (ex: *"Espaço Cultural Casa Pipa"*, *"Praça Central"*).
   * **DataHora**: Horário e data do encontro.
   * **Categoria**: `Campeonato/Cultura Jovem`, `Roda de Conversa` ou `Clube do Livro`.
   * **LinkInscricao**: Link do grupo do WhatsApp ou formulário.

---

## 📦 Atualização de Pacotes e Dependências

Para manter as bibliotecas atualizadas com segurança:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
npm update
npm run build
```

