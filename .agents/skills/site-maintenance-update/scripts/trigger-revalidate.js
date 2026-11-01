/**
 * Disparador de Revalidação de Cache Sob Demanda (ISR)
 * Uso: node trigger-revalidate.js [url_opcional]
 */

const http = require("http");
const https = require("https");

const targetUrl = process.argv[2] || "http://localhost:3000/api/revalidate";

console.log(`Disparando revalidação para: ${targetUrl}...`);

const client = targetUrl.startsWith("https") ? https : http;

client.get(targetUrl, (res) => {
  let data = "";
  res.on("data", (chunk) => (data += chunk));
  res.on("end", () => {
    try {
      const json = JSON.parse(data);
      console.log("✓ Revalidação concluída com sucesso!");
      console.log(`  Timestamp: ${json.timestamp}`);
      console.log(`  Mensagem: ${json.message}`);
    } catch (e) {
      console.log("Resposta recebida:", data);
    }
  });
}).on("error", (err) => {
  console.error("✗ Erro ao solicitar revalidação:", err.message);
});

