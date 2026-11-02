import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tipo, bairro, texto, livro, autor } = body;

    if (!texto && !livro) {
      return NextResponse.json(
        { error: "O texto da pauta ou o nome do livro é obrigatório." },
        { status: 400 }
      );
    }

    const notionApiKey = process.env.NOTION_API_KEY?.trim();
    const sugestoesDbId = process.env.NOTION_DATABASE_SUGESTOES_ID?.trim();

    const timestamp = new Date().toISOString();
    const hojeData = timestamp.split("T")[0];

    // Monta o resumo e título da sugestão
    let tituloFormatado = "";
    let mensagemFormatada = "";
    let tipoFormatado = tipo === "livro" ? "Clube do Livro" : "Pauta Câmara";

    if (tipo === "livro") {
      tituloFormatado = `[Indicação Livro] ${livro}${autor ? ` - ${autor}` : ""}`;
      mensagemFormatada = `Obra: ${livro}\nAutor: ${autor || "Não especificado"}\nEnviado em: ${new Date().toLocaleString("pt-BR")}`;
    } else {
      tituloFormatado = `[${bairro ? bairro.trim() : "Geral - Matão"}] ${texto.slice(0, 50)}${texto.length > 50 ? "..." : ""}`;
      mensagemFormatada = `Bairro: ${bairro || "Não informado"}\n\nRelato do Cidadão:\n"${texto}"\n\nEnviado em: ${new Date().toLocaleString("pt-BR")}`;
    }

    // Se a tabela do Notion estiver configurada, insere diretamente via Notion SDK
    if (notionApiKey && sugestoesDbId) {
      const notion = new Client({ auth: notionApiKey });

      try {
        // Obter propriedades existentes da base para mapeamento resiliente
        const dbMeta = await notion.databases.retrieve({ database_id: sugestoesDbId });
        const existingProps = dbMeta.properties || {};

        // Identifica nome da propriedade Title
        const titlePropKey =
          Object.keys(existingProps).find((k) => existingProps[k].type === "title") || "Titulo";

        const propertiesPayload: Record<string, any> = {
          [titlePropKey]: {
            title: [{ text: { content: tituloFormatado } }],
          },
        };

        // Bairro (se existir a coluna)
        const bairroKey = Object.keys(existingProps).find(
          (k) => k.toLowerCase() === "bairro"
        );
        if (bairroKey && bairro) {
          if (existingProps[bairroKey].type === "select") {
            propertiesPayload[bairroKey] = { select: { name: bairro.trim() } };
          } else if (existingProps[bairroKey].type === "rich_text") {
            propertiesPayload[bairroKey] = {
              rich_text: [{ text: { content: bairro.trim() } }],
            };
          }
        }

        // Mensagem / Descrição (se existir coluna)
        const msgKey = Object.keys(existingProps).find(
          (k) =>
            k.toLowerCase() === "mensagem" ||
            k.toLowerCase() === "descricao" ||
            k.toLowerCase() === "relato" ||
            k.toLowerCase() === "texto"
        );
        if (msgKey) {
          propertiesPayload[msgKey] = {
            rich_text: [{ text: { content: mensagemFormatada } }],
          };
        }

        // Tipo (se existir coluna)
        const tipoKey = Object.keys(existingProps).find(
          (k) => k.toLowerCase() === "tipo" || k.toLowerCase() === "categoria"
        );
        if (tipoKey) {
          if (existingProps[tipoKey].type === "select") {
            propertiesPayload[tipoKey] = { select: { name: tipoFormatado } };
          } else if (existingProps[tipoKey].type === "rich_text") {
            propertiesPayload[tipoKey] = {
              rich_text: [{ text: { content: tipoFormatado } }],
            };
          }
        }

        // Status (se existir coluna)
        const statusKey = Object.keys(existingProps).find(
          (k) => k.toLowerCase() === "status"
        );
        if (statusKey && existingProps[statusKey].type === "select") {
          propertiesPayload[statusKey] = { select: { name: "Novo" } };
        }

        // Data (se existir coluna de data)
        const dataKey = Object.keys(existingProps).find(
          (k) => k.toLowerCase() === "data" || k.toLowerCase() === "dataenvio"
        );
        if (dataKey && existingProps[dataKey].type === "date") {
          propertiesPayload[dataKey] = { date: { start: hojeData } };
        }

        // Cria a página no Notion
        await notion.pages.create({
          parent: { database_id: sugestoesDbId },
          properties: propertiesPayload,
        });

        console.log(`[Notion Inbox] Nova sugestão gravada com sucesso: "${tituloFormatado}"`);

        return NextResponse.json({
          success: true,
          destination: "notion",
          message: "Sugestão cadastrada com sucesso na caixa de entrada do Notion!",
        });
      } catch (notionError: any) {
        console.error(
          "[Notion Inbox] Erro ao gravar sugestão no Notion. Salvando em contingência local.",
          notionError
        );
        // Fallback local caso o Notion falhe
      }
    }

    // Salva em arquivo de contingência local se o Notion não estiver configurado
    const dataDir = path.resolve(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const filePath = path.join(dataDir, "sugestoes-comunidade.json");
    let listaSugestoes = [];
    if (fs.existsSync(filePath)) {
      try {
        listaSugestoes = JSON.parse(fs.readFileSync(filePath, "utf8"));
      } catch (e) {
        listaSugestoes = [];
      }
    }

    const novoRegistro = {
      id: `sugestao-${Date.now()}`,
      tipo: tipoFormatado,
      titulo: tituloFormatado,
      bairro: bairro || "Geral",
      mensagem: mensagemFormatada,
      data: timestamp,
      status: "Novo (Pendente Notion)",
    };

    listaSugestoes.unshift(novoRegistro);
    fs.writeFileSync(filePath, JSON.stringify(listaSugestoes, null, 2), "utf8");

    console.log(`[Contingência Local] Sugestão salva em data/sugestoes-comunidade.json`);

    return NextResponse.json({
      success: true,
      destination: "local_cache",
      message:
        "Sugestão recebida pela comissão popular! (Armazenada em contingência aguardando tabela do Notion)",
    });
  } catch (err: any) {
    console.error("[API sugerir-pauta] Erro interno:", err);
    return NextResponse.json(
      { error: "Erro interno ao processar a sugestão." },
      { status: 500 }
    );
  }
}
