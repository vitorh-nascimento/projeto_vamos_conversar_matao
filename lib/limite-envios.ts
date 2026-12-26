// shortcut: contagem na memória de cada instância. Na Vercel, o limite entre instâncias
// precisa da regra de Rate Limit do Firewall descrita no README.
const MAXIMO = 10;
export const LIMITE_JANELA_S = 10 * 60;
const MAXIMO_DE_IPS = 5000;

const envios = new Map<string, { total: number; fim: number }>();

/** Conta mais um envio do IP e diz se ele passou do limite. */
export function excedeuLimite(ip: string): boolean {
  const agora = Date.now();
  const atual = envios.get(ip);
  if (atual && atual.fim > agora) return ++atual.total > MAXIMO;

  // A reinserção mantém o Map na ordem de início, então o primeiro é o mais antigo.
  envios.delete(ip);
  for (const [chave, { fim }] of envios) {
    if (fim > agora && envios.size < MAXIMO_DE_IPS) break;
    envios.delete(chave);
  }
  envios.set(ip, { total: 1, fim: agora + LIMITE_JANELA_S * 1000 });
  return false;
}

/** A Vercel sobrescreve estes cabeçalhos; em outra hospedagem, confira o proxy. */
export function ipDoPedido(headers: Headers): string {
  return (
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "desconhecido"
  );
}
