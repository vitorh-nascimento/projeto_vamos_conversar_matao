import { CamaraPauta, ClubeLivro, EventoComunitario } from "./types";

export const mockCamaraPautas: CamaraPauta[] = [
  {
    id: "camara-01",
    titulo: "Resumo da Câmara: Linhas de Ônibus e Tarifa nos Bairros",
    data: "2026-10-28",
    tema: "Transporte",
    resumo:
      "A Câmara discutiu o corte de horários das linhas de ônibus para os bairros Paraíso, Silveira e Vila Santa Cruz aos finais de semana. Aprovou-se um requerimento cobrando da concessionária o restabelecimento imediato da frequência, além de estudo para subsídio público e tarifa social estudantil.",
    status: "Em Votação",
    impactoDireto:
      "Pode restabelecer ônibus a cada 30 minutos aos sábados e domingos para quem trabalha ou estuda longe do centro.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    id: "camara-02",
    titulo: "Destinação Orçamentária para Espaços Culturais e Praças da Juventude",
    data: "2026-10-21",
    tema: "Cultura",
    resumo:
      "Aprovada a emenda que reserva 1,8% do orçamento livre de obras para manutenção e iluminação de praças públicas periféricas, instalação de pontos de Wi-Fi comunitário e reativação da concha acústica municipal para eventos autônomos de jovens.",
    status: "Aprovado",
    impactoDireto:
      "Verba garantida para reformas de pistas de skate, quadras abertas e fomento aos saraus e rodas de conversa de rua.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    id: "camara-03",
    titulo: "Ampliação do Atendimento Noturno no Posto de Saúde Central",
    data: "2026-10-14",
    tema: "Saúde",
    resumo:
      "Proposta para estender a triagem de atenção básica até as 22h, aliviando a sobrecarga do Pronto-Socorro do Hospital Carlos Fernando Malzoni para casos de menor complexidade de trabalhadores do comércio e indústria.",
    status: "Em Votação",
    impactoDireto:
      "Trabalhadores com jornada comercial poderão consultar clínico geral e retirar remédios após o expediente.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    id: "camara-04",
    titulo: "Fortalecimento e Remuneração Justa para Cooperativas de Reciclagem",
    data: "2026-10-07",
    tema: "Meio Ambiente",
    resumo:
      "Projeto que regulamenta o contrato de prestação de serviço entre a Prefeitura e as famílias de catadores de materiais recicláveis de Matão, fornecendo EPIs, galpão salubre e pagamento por tonelada recolhida.",
    status: "Aprovado",
    impactoDireto:
      "Dignidade trabalhista para os recicladores locais e redução do volume de lixo descartado incorretamente.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    id: "camara-05",
    titulo: "Transparência Ativa: Transmissão e Votação Nominal em Telão",
    data: "2026-09-30",
    tema: "Transparência",
    resumo:
      "Obrigatoriedade de painel eletrônico com votos de cada vereador visíveis na transmissão ao vivo pelo YouTube e afixação semanal das atas resumidas nos quadros de avisos dos postos de saúde e escolas.",
    status: "Aprovado",
    impactoDireto:
      "Você poderá checar em segundos como cada vereador votou nas leis que afetam seu bairro sem jargões jurídicos.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
  {
    id: "camara-06",
    titulo: "Incentivo Fiscal Irrestrito a Loteamentos Fechados",
    data: "2026-09-18",
    tema: "Habitação",
    resumo:
      "Proposta de isenção de taxas cartorárias e tributos de infraestrutura para novos condomínios de alto padrão sem contrapartida de habitação popular no município.",
    status: "Arquivado",
    impactoDireto:
      "Foi barrada a tentativa de beneficiar especulação imobiliária sem gerar habitação acessível para famílias de baixa renda.",
    linkOficial: "https://www.camaramatao.sp.gov.br",
  },
];

export const mockClubeLivroAtual: ClubeLivro = {
  id: "livro-01",
  livro: "As Veias Abertas da América Latina",
  autor: "Eduardo Galeano",
  cicloAtual: true,
  leituraSugerida: "Capítulos 1 e 2: Febre do Ouro, Febre da Prata e o Rei Açúcar",
  localEncontro: "Espaço Casa Pipa (Matão - SP)",
  dataEncontro: "Quinta-feira, às 19h30",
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
    nome: "Competição de Free Fire + Debate: Juventude, Games e Futuro",
    local: "Espaço Casa Pipa",
    dataHora: "Sábado, 15h00 às 19h00",
    categoria: "Campeonato/Cultura Jovem",
    destaque: true,
    tagline: "Disputa em squads no telão com premiação simbólica, seguido de bate-papo aberto sobre algoritmos, trampo digital e a cidade que queremos.",
    linkInscricao: "https://chat.whatsapp.com/invite-vamos-conversar-matao",
    descricao:
      "Campeonato aberto no modo Battle Royale com times da cidade, narrador ao vivo, seguido de uma rodada de ideias sobre precarização de entregadores, games e criação de conteúdo no interior.",
  },
  {
    id: "evento-02",
    nome: "Roda na Praça: Juventude, Democracia e o Bairro Vivo",
    local: "Praça Central (Matriz de Matão)",
    dataHora: "Domingo, 16h30",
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
    local: "Espaço Casa Pipa",
    dataHora: "Quinta-feira, 19h30",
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

