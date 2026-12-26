import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { iguais } from "@/lib/segredo";

/** Atualiza a página inicial. Só POST: o Next.js responde 405 aos outros métodos. */
export async function POST(request: NextRequest) {
  const segredo = process.env.REVALIDATION_SECRET?.trim();
  if (!segredo) {
    console.error("[Revalidate] REVALIDATION_SECRET não configurado; chamada recusada.");
    return NextResponse.json({ message: "Revalidação não configurada" }, { status: 503 });
  }

  const recebido = request.headers.get("x-revalidation-secret") ?? "";
  if (!iguais(recebido, segredo)) {
    return NextResponse.json({ message: "Segredo ausente ou inválido" }, { status: 401 });
  }

  revalidatePath("/");
  return NextResponse.json({
    revalidated: true,
    timestamp: new Date().toISOString(),
    message: "Cache da página inicial revalidado com sucesso para dados do Notion CMS.",
  });
}
