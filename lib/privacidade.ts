/** Dias que uma sugestão fica no Notion. Vale para o texto do aviso e para a limpeza diária. */
export const PRAZO_DIAS = 30;

// Texto público, exibido no aviso do formulário.
export const PRIVACIDADE = {
  responsavel: "Vitor Hugo Nascimento",
  prazo: `${PRAZO_DIAS} dias`,
  contato: "vitor.nascimentoprofessional@outlook.com",
} as const;
