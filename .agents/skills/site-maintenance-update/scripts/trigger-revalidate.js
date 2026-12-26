/**
 * Disparador de Revalidação de Cache Sob Demanda (ISR)
 * Uso: REVALIDATION_SECRET=... node trigger-revalidate.js [url_opcional]
 */

const targetUrl = process.argv[2] || "http://localhost:3000/api/revalidate";
const segredo = process.env.REVALIDATION_SECRET;

async function main() {
  if (!segredo) throw new Error("defina a variável REVALIDATION_SECRET");

  console.log(`Disparando revalidação para: ${targetUrl}...`);
  const res = await fetch(targetUrl, {
    method: "POST",
    headers: { "x-revalidation-secret": segredo },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${json.message}`);

  console.log("✓ Revalidação concluída com sucesso!");
  console.log(`  Timestamp: ${json.timestamp}`);
  console.log(`  Mensagem: ${json.message}`);
}

main().catch((err) => {
  console.error("✗ Erro ao solicitar revalidação:", err.message);
  process.exitCode = 1;
});
