import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  // Opcional: proteção com segredo de webhook
  if (process.env.REVALIDATION_SECRET && secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ message: "Token inválido" }, { status: 401 });
  }

  try {
    revalidatePath("/");
    return NextResponse.json({
      revalidated: true,
      timestamp: new Date().toISOString(),
      message: "Cache da página inicial revalidado com sucesso para dados do Notion CMS.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: "Erro ao revalidar cache", error: err?.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  return GET(request);
}

