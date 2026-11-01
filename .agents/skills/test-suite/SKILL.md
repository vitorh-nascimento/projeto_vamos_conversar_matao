---
name: test-suite
description: >-
  Use this skill to run automated tests, sanity checks, TypeScript verification,
  responsive layout checks, and Notion API schema integrity audits for the "Vamos Conversar?" website.
---

# Suíte de Testes e Garantia de Qualidade

Esta skill orienta a validação completa de código, integridade do build de produção e diagnóstico da integração com o Notion CMS.

## 🧪 Comandos Rápidos

Execute a rotina completa de testes automatizados com o script da skill:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
node .agents/skills/test-suite/scripts/run-tests.js
```

O script executa 4 baterias de verificação:
1. **Auditoria de Variáveis e Credenciais:** Checa presença e formato de `.env.local`.
2. **Diagnóstico da API do Notion:** Valida autenticação com o Notion e existência das tabelas.
3. **Integridade TypeScript & Build:** Executa checagem de tipos e compilação do Next.js.
4. **Verificação de Fallback:** Garante que a aplicação permanece 100% funcional caso o Notion fique offline.

---

## 📋 Checklist Manual de Usabilidade Mobile

Antes de publicar qualquer atualização, verifique no navegador (F12 > modo dispositivo):

- [ ] **Menu Gaveta:** Abre e fecha suavemente sem congelar a rolagem da página.
- [ ] **Botão WhatsApp:** Abre o link correto do grupo sem bloquear o popup no celular.
- [ ] **Tamanho dos Botões:** Todos os botões possuem área de toque maior ou igual a 44x44px.
- [ ] **Modais de Ação:** Fecham com tecla Esc e ao tocar no backdrop escurecido.
- [ ] **Cards da Câmara:** Filtros de temas funcionam com toque e rolagem lateral suave.

