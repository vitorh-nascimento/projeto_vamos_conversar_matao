import { CamaraPauta, ClubeLivro, EventoComunitario } from "./types";

export const mockCamaraPautas: CamaraPauta[] = [
  {
    id: "camara-01",
    titulo: "Saúde da Mulher: Cobrança da Lei da Mamografia em até 30 Dias nas UBSs",
    data: "2026-10-27",
    tema: "Saúde",
    resumo:
      "Por meio da Indicação nº 637/2026, a vereadora Ana Mondini cobrou que a Prefeitura e as UBSs façam cumprir a Lei Municipal nº 5.729/2023. A legislação garante a realização de mamografia pelo SUS em até 30 dias e consulta com especialista em 15 dias. A parlamentar apontou uma contradição: enquanto a superintendência do Hospital de Matão informa que há vagas ociosas para exames, mulheres nos postos de saúde relatam que não conseguem agendar por desconhecimento da lei por parte das unidades.",
    status: "Aprovado",
    impactoDireto:
      "Mulheres a partir de 35 anos têm direito legal de realizar o exame em no máximo 30 dias na rede municipal de Matão, com prioridade ginecológica em até 5 dias em caso de suspeita.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9033/vereadora-cobra-divulgacao-da-lei-que-garante-mamografia-em-ate-30-dias/",
  },
  {
    id: "camara-02",
    titulo: "Fiscalização do Transporte Coletivo e Horários nos Bairros",
    data: "2026-10-27",
    tema: "Transporte",
    resumo:
      "Requerimento cobrando explicações da Secretaria de Trânsito e da concessionária sobre atrasos recorrentes e cortes de linhas aos fins de semana nos bairros Paraíso, Silveira e Vila Santa Cruz. Trabalhadores e estudantes relatam esperas de até 2 horas nos pontos aos domingos.",
    status: "Em Votação",
    impactoDireto:
      "Pressiona pela volta dos ônibus de hora em hora aos sábados e domingos para quem trabalha longe do centro.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/0/galeria-de-videos/1268/37-sessao-ordinaria-da-camara-municipal-de-matao-realizada-em-27102026",
  },
  {
    id: "camara-03",
    titulo: "Audiências Públicas para a Lei Orçamentária Anual (LOA)",
    data: "2026-10-28",
    tema: "Transparência",
    resumo:
      "Definido o calendário de audiências públicas para debater onde a Prefeitura vai aplicar a verba municipal em 2027. O projeto abre espaço para a população sugerir reformas de praças, priorização de postos de saúde da família e incentivo a eventos da juventude.",
    status: "Em Votação",
    impactoDireto:
      "Oportunidade para os bairros exigirem que o orçamento atenda praças e iluminação pública na periferia.",
    linkOficial: "https://www.camaramatao.sp.gov.br/portal/diario-oficial",
  },
  {
    id: "camara-04",
    titulo: "Prevenção a Enchentes e Desassoreamento do Córrego São Lourenço",
    data: "2026-10-29",
    tema: "Meio Ambiente",
    resumo:
      "Aprovada indicação que cobra a limpeza, retirada de entulho e desassoreamento nas margens do Córrego São Lourenço antes das fortes chuvas de verão. O objetivo é evitar inundações que historicamente prejudicam famílias e o comércio nas áreas mais baixas de Matão.",
    status: "Aprovado",
    impactoDireto:
      "Protege residências próximas ao córrego contra alagamentos e perdas materiais durante os temporais de fim de ano.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9035/chuvas-e-calor-acendem-alerta-e-vereador-cobra-acoes-preventivas-contra-a-dengue/",
  },
  {
    id: "camara-05",
    titulo: "Adequação de Cargos no Concurso Público Municipal",
    data: "2026-10-30",
    tema: "Educação",
    resumo:
      "A Câmara deliberou sobre a criação e adequação do quadro de vagas para o novo Concurso da Prefeitura de Matão. O foco está na contratação de professores de apoio, monitores de creches municipais e agentes comunitários de saúde para os novos bairros residenciais.",
    status: "Aprovado",
    impactoDireto:
      "Mais monitores nas creches e escolas municipais, garantindo suporte para crianças com necessidades específicas.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9044/certificado-educador-paulo-freire-reconhece-tres-professores-da-rede-municipal/",
  },
  {
    id: "camara-06",
    titulo: "Cronograma de Castração e Atendimento do Castramóvel nos Bairros",
    data: "2026-10-31",
    tema: "Saúde",
    resumo:
      "Requerimento solicitando cronograma detalhado de circulação do Castramóvel pelos bairros afastados do centro. A meta é viabilizar castrações gratuitas de cães e gatos, auxiliando protetores independentes e famílias de baixa renda de Matão.",
    status: "Em Votação",
    impactoDireto:
      "Acesso gratuito à castração veterinária perto de casa para quem não tem condução para levar o animal até o centro.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9042/dezembro-caramelo-busca-incentivar-adocao-de-animais-sem-raca-definida/",
  },
];

export const mockClubeLivroAtual: ClubeLivro = {
  id: "livro-01",
  livro: "As Veias Abertas da América Latina",
  autor: "Eduardo Galeano",
  cicloAtual: true,
  leituraSugerida: "Capítulos 1 e 2: Febre do Ouro, Febre da Prata e o Rei Açúcar",
  localEncontro: "Espaço Casa Pipa (Matão - SP)",
  dataEncontro: "Quinta-feira, às 19h30 (05/11)",
  sinopse:
    "Uma obra visceral que desvenda as estruturas coloniais e econômicas da pilhagem histórica da América Latina, conectando a extração mineral e a monocultura às desigualdades contemporâneas que ainda reverberam nas cidades brasileiras.",
  capaUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop",
  perguntasNorteadoras: [
    "Como o ciclo histórico da monocultura e mineração moldou a estrutura do trabalho assalariado no interior paulista?",
    "Galeano aponta que 'a divisão internacional do trabalho consiste em que uns países especializam-se em ganhar e outros em perder'. Como isso se expressa hoje na tecnologia e indústria?",
    "Quais paralelos podemos traçar entre as veias abertas do continente e as lutas cotidianas por terra, moradia e dignidade em cidades médias como Matão?",
    "De que forma a leitura coletiva desse clássico nos ajuda a pensar em soberania comunitária e organização popular na nossa quebrada?",
  ],
};

export const mockEventosComunitarios: EventoComunitario[] = [
  {
    id: "evento-01",
    nome: "1º Torneio Free Fire + Debate: Juventude, Algoritmos e Futuro",
    local: "Espaço Cultural Casa Pipa",
    dataHora: "Sábado (07/11), 15h00 às 19h00",
    categoria: "Campeonato/Cultura Jovem",
    destaque: true,
    tagline: "Disputa em squads no telão com premiação simbólica, seguido de bate-papo aberto sobre algoritmos, trampo digital e a cidade que queremos.",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
    descricao:
      "Campeonato aberto no modo Battle Royale com times da cidade, narrador ao vivo, seguido de uma rodada de ideias sobre precarização de entregadores, games e criação de conteúdo no interior.",
  },
  {
    id: "evento-02",
    nome: "Roda na Praça: O Que a Câmara Municipal Faz Por Nós?",
    local: "Praça Central (Matriz de Matão)",
    dataHora: "Domingo (08/11), 16h30",
    categoria: "Roda de Conversa",
    destaque: true,
    tagline: "Microfone aberto, banqueta na calçada, café comunitário e tradução popular do orçamento da prefeitura.",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
    descricao:
      "Encontro ao ar livre com som portátil e cartazes explicativos para desmistificar como o dinheiro dos impostos de Matão é gasto e quais são as prioridades reais do nosso povo.",
  },
  {
    id: "evento-03",
    nome: "Clube do Livro: As Veias Abertas da América Latina",
    local: "Espaço Cultural Casa Pipa",
    dataHora: "Quinta-feira (05/11), 19h30",
    categoria: "Clube do Livro",
    destaque: false,
    tagline: "Debate dos capítulos 1 e 2 com mediação horizontal e pipoca à vontade. Não precisa ter lido tudo para colar!",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
    descricao:
      "Roda de leitura aberta onde cada pessoa compartilha suas anotações, dúvidas e reflexões sobre a obra de Galeano.",
  },
  {
    id: "evento-04",
    nome: "Oficina Autônoma de Fanzines & Lambe-Lambe Político",
    local: "Praça Pública (Vila Santa Cruz)",
    dataHora: "Sábado seguinte, 10h00",
    categoria: "Campeonato/Cultura Jovem",
    destaque: false,
    tagline: "Recorte, colagem, poesia marginal e impressão artesanal para ocupar as paredes de Matão com arte crítica.",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
    descricao:
      "Oficina prática com tesouras, revistas antigas, xerox e cola de trigo para produzir cartazes e fanzines comunitários.",
  },
];
