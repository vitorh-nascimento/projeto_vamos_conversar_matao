import { NextRequest, NextResponse } from "next/server";
import { baseDeSugestoes, limparSugestoes } from "@/lib/limpeza-sugestoes";
import { criarNotion } from "@/lib/notion-client";
import { iguais } from "@/lib/segredo";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

/** Para antes do limite da Vercel, com folga para o último pedido ao Notion. */
const TEMPO_UTIL_MS = 240_000;

/**
 * Limpeza diária das sugestões vencidas, chamada pela Vercel (vercel.json) por GET.
 * Só apaga com LIMPEZA_SUGESTOES_ATIVA=1; sem isso, ou com ?simular=1, apenas conta.
 */
export async function GET(request: NextRequest) {
  const segredo = process.env.CRON_SECRET?.trim();
  if (!segredo) {
    console.error("[Limpeza] CRON_SECRET não configurado; chamada recusada.");
    return NextResponse.json({ message: "Limpeza não configurada" }, { status: 503 });
  }
  if (!iguais(request.headers.get("authorization") ?? "", `Bearer ${segredo}`)) {
    return NextResponse.json({ message: "Segredo ausente ou inválido" }, { status: 401 });
  }

  const notion = criarNotion();
  const baseId = baseDeSugestoes();
  if (!notion || !baseId) {
    console.error("[Limpeza] Base de sugestões ausente ou igual a outra base; nada foi feito.");
    return NextResponse.json({ message: "Base de sugestões não configurada" }, { status: 503 });
  }

  const simular =
    process.env.LIMPEZA_SUGESTOES_ATIVA?.trim() !== "1" ||
    request.nextUrl.searchParams.has("simular");
  const resultado = await limparSugestoes(notion, baseId, {
    simular,
    fimMs: Date.now() + TEMPO_UTIL_MS,
  });

  // Nunca registre título, bairro, relato, livro ou autor nos logs.
  const { vencidas, movidas, falhas, restantes, consultaCompleta, erros } = resultado;
  const incompleta = falhas > 0 || !consultaCompleta || (!simular && restantes > 0);
  const resumo =
    `[Limpeza] ${simular ? "Simulação" : "Execução"}: vencidas=${vencidas} movidas=${movidas} ` +
    `falhas=${falhas} restantes=${restantes} consultaCompleta=${consultaCompleta}` +
    (erros.length > 0 ? ` erros=${erros.join(",")}` : "");
  if (incompleta) console.error(resumo);
  else console.log(resumo);

  return NextResponse.json({ simulacao: simular, ...resultado }, { status: incompleta ? 500 : 200 });
}
