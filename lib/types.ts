export type CamaraStatus = 'Em Votação' | 'Aprovado' | 'Arquivado' | string;

export interface CamaraPauta {
  id: string;
  titulo: string;
  data?: string; // ISO date format or readable string
  tema: string; // Saúde, Transporte, Educação, etc.
  resumo: string; // Tradução didática do impacto das decisões
  status: CamaraStatus;
  linkOficial?: string;
  impactoDireto?: string;
}

export interface ClubeLivro {
  id: string;
  livro: string;
  autor?: string;
  cicloAtual: boolean;
  leituraSugerida?: string; // ex: "Capítulos 1 e 2: O Sinal da Cruz nas Espadas"
  perguntasNorteadoras: string[]; // Questões reflexivas para o debate
  dataEncontro?: string; // Data e horário do próximo encontro
  localEncontro?: string; // ex: "Espaço Casa Pipa"
  capaUrl?: string;
  sinopse?: string;
}

export type EventoCategoria = 
  | 'Clube do Livro' 
  | 'Roda de Conversa' 
  | 'Campeonato/Cultura Jovem' 
  | 'Oficina Cidadã'
  | string;

export interface EventoComunitario {
  id: string;
  nome: string;
  local?: string; // Praça Pública, Casa Pipa, etc.
  dataHora?: string;
  categoria?: EventoCategoria;
  linkInscricao?: string;
  descricao?: string;
  destaque?: boolean;
  tagline?: string;
}

/** Resultado real da consulta a uma tabela do Notion. */
export type SituacaoDados = 'ok' | 'vazio' | 'falha' | 'nao-configurado' | 'exemplo';

export interface Consulta<T> {
  dados: T;
  situacao: SituacaoDados;
}
