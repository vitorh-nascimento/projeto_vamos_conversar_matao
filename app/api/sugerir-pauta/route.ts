import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { excedeuLimite, ipDoPedido, LIMITE_JANELA_S } from "@/lib/limite-envios";
import { criarNotion } from "@/lib/notion-client";
import { TAMANHO_MAXIMO_CORPO, validarSugestao } from "@/lib/sugestao";

export async function POST(request: NextRequest) {
  try {
    const validacao = validarSugestao(await lerCorpo(request));
    if ("erro" in validacao) {
      return NextResponse.json({ error: validacao.erro }, { status: 400 });
    }
    const sugestao = validacao.dados;

    if (excedeuLimite(ipDoPedido(request.headers))) {
      return NextResponse.json(
        { error: "Muitos envios em pouco tempo. Aguarde alguns minutos e tente de novo." },
        { status: 429, headers: { "Retry-After": String(LIMITE_JANELA_S) } }
      );
    }

    const notion = criarNotion();
    const sugestoesDbId = process.env.NOTION_DATABASE_SUGESTOES_ID?.trim();

    const agora = new Date();
    const timestamp = agora.toISOString();
    const fuso = { timeZone: "America/Sao_Paulo" };
    const hojeData = agora.toLocaleDateString("en-CA", fuso);
    const enviadoEm = `Enviado em: ${agora.toLocaleString("pt-BR", fuso)}`;

    // Monta o resumo e título da sugestão
    let tituloFormatado: string;
    let mensagemFormatada: string;
    let bairro: string | undefined;
    const tipoFormatado = sugestao.tipo === "livro" ? "Clube do Livro" : "Pauta Câmara";

    if (sugestao.tipo === "livro") {
      const { livro, autor } = sugestao;
      tituloFormatado = `[Indicação Livro] ${livro}${autor ? ` - ${autor}` : ""}`;
      mensagemFormatada = `Obra: ${livro}\nAutor: ${autor || "Não especificado"}\n${enviadoEm}`;
    } else {
      bairro = sugestao.bairro;
      const letras = Array.from(sugestao.texto);
      const resumo = letras.slice(0, 50).join("") + (letras.length > 50 ? "..." : "");
      tituloFormatado = `[${bairro}] ${resumo}`;
      mensagemFormatada = `Bairro: ${bairro}\n\nRelato do Cidadão:\n"${sugestao.texto}"\n\n${enviadoEm}`;
    }

    // Se a tabela do Notion estiver configurada, insere diretamente via Notion SDK
    if (notion && sugestoesDbId) {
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
            propertiesPayload[bairroKey] = { select: { name: bairro } };
          } else if (existingProps[bairroKey].type === "rich_text") {
            propertiesPayload[bairroKey] = {
              rich_text: [{ text: { content: bairro } }],
            };
          }
        }

        // Mensagem / Descrição (se existir coluna)
        const msgKey = Object.keys(existingProps).find(
          (k) =>
            existingProps[k].type === "rich_text" &&
            ["mensagem", "descricao", "relato", "texto"].includes(k.toLowerCase())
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
          // Sem coluna para a mensagem, o relato vai no corpo da página para não se perder.
          ...(!msgKey && {
            children: [
              { paragraph: { rich_text: [{ text: { content: mensagemFormatada } }] } },
            ],
          }),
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

/** Lê o corpo como JSON. Devolve null se for grande demais ou malformado. */
async function lerCorpo(request: NextRequest): Promise<unknown> {
  if (Number(request.headers.get("content-length")) > TAMANHO_MAXIMO_CORPO) return null;
  const texto = await request.text();
  if (texto.length > TAMANHO_MAXIMO_CORPO) return null;
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}
