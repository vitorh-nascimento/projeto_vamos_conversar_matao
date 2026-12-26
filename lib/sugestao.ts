import { BAIRROS, BAIRRO_NAO_INFORMADO } from "./bairros";

// O Notion aceita 2.000 caracteres por bloco, contando bairro, data e rótulos.
// https://developers.notion.com/reference/request-limits
export const LIMITES = { texto: 1500, livro: 200, autor: 120 } as const;

/** Folga para acentos e emojis escapados no JSON. */
export const TAMANHO_MAXIMO_CORPO = 20_000;

export type Sugestao =
  | { tipo: "pauta"; bairro: string; texto: string }
  | { tipo: "livro"; livro: string; autor: string };

type Validacao = { dados: Sugestao } | { erro: string };

export function validarSugestao(corpo: unknown): Validacao {
  if (typeof corpo !== "object" || corpo === null || Array.isArray(corpo)) {
    return { erro: "Envio inválido. Recarregue a página e tente de novo." };
  }
  const { tipo, texto, bairro, livro, autor } = corpo as Record<string, unknown>;

  if (tipo === "pauta") {
    const erro = conferirTexto("O relato", texto, LIMITES.texto, true);
    if (erro) return { erro };
    const escolhido = bairro === undefined || bairro === "" ? BAIRRO_NAO_INFORMADO : bairro;
    if (
      escolhido !== BAIRRO_NAO_INFORMADO &&
      !(BAIRROS as readonly unknown[]).includes(escolhido)
    ) {
      return { erro: "Escolha um bairro da lista." };
    }
    return { dados: { tipo, bairro: escolhido as string, texto: (texto as string).trim() } };
  }

  if (tipo === "livro") {
    const erro =
      conferirTexto("O título do livro", livro, LIMITES.livro, true) ??
      conferirTexto("O nome do autor", autor, LIMITES.autor, false);
    if (erro) return { erro };
    return {
      dados: {
        tipo,
        livro: (livro as string).trim(),
        autor: ((autor as string | undefined) ?? "").trim(),
      },
    };
  }

  return { erro: "Tipo de sugestão inválido." };
}

function conferirTexto(
  nome: string,
  valor: unknown,
  maximo: number,
  obrigatorio: boolean
): string | undefined {
  if (valor === undefined && !obrigatorio) return;
  if (typeof valor !== "string") return `${nome} precisa ser um texto.`;
  const limpo = valor.trim();
  if (!limpo && obrigatorio) return `${nome} é obrigatório.`;
  if (limpo.length > maximo) return `${nome} pode ter no máximo ${maximo} caracteres.`;
}
