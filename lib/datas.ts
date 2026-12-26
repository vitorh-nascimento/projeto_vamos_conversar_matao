/**
 * Formata datas vindas do Notion. "2026-10-27" é um dia, sem fuso; com horário,
 * mostra no fuso de Matão. Texto que não é data ISO volta como veio.
 */
export function formatarData(valor: string): string {
  if (!/^\d{4}-\d{2}-\d{2}/.test(valor)) return valor;
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return valor;

  const temHora = valor.includes("T");
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(temHora
      ? { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }
      : { timeZone: "UTC" }),
  });
}
