import { CamaraPauta, ClubeLivro, EventoComunitario } from "./types";

export const mockCamaraPautas: CamaraPauta[] = [
  {
    id: "camara-01",
    titulo: "Saúde da Mulher: Cobrança da Lei da Mamografia em até 30 Dias nas UBSs",
    data: "2026-10-27",
    tema: "Saúde",
    resumo:
      "A vereadora Ana Mondini apresentou a Indicação nº 637/2026 cobrando da Secretaria de Saúde a divulgação e o cumprimento da Lei Municipal nº 5.729/2023 nas UBSs e postos de Saúde da Família. A lei assegura mamografia pelo SUS em até 30 dias e especialista em 15 dias. A parlamentar apontou uma contradição: o Hospital de Matão relata que sobram cotas de exames, mas mulheres nas unidades básicas não conseguem agendar por falta de informação das equipes da ponta.",
    status: "Aprovado",
    impactoDireto:
      "Mulheres a partir de 35 anos têm direito legal a mamografia em no máximo 30 dias em Matão, com prioridade ginecológica em até 5 dias em casos de suspeita.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9033/vereadora-cobra-divulgacao-da-lei-que-garante-mamografia-em-ate-30-dias/",
  },
  {
    id: "camara-02",
    titulo: "Prevenção contra Dengue: Cobrança de Mutirões de Limpeza nos Bairros",
    data: "2026-10-28",
    tema: "Saúde",
    resumo:
      "O vereador Haroldo Gago encaminhou indicação ao prefeito Cido Ferrari solicitando a intensificação imediata das ações preventivas contra a dengue com a chegada do calor e das chuvas de verão. O pedido propõe mutirões de limpeza nos bairros para retirar entulhos, eliminar criadouros do Aedes aegypti em calhas e terrenos e fiscalizar imóveis para evitar epidemias no município.",
    status: "Em Votação",
    impactoDireto:
      "Eliminação de focos do mosquito transmissor da dengue nas ruas e terrenos baldios próximos às residências antes do período crítico de chuva.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9035/chuvas-e-calor-acendem-alerta-e-vereador-cobra-acoes-preventivas-contra-a-dengue/",
  },
  {
    id: "camara-03",
    titulo: "Causa Animal: Projeto 'Dezembro Caramelo' Incentiva Adoção de Cães sem Raça Definida",
    data: "2026-10-30",
    tema: "Meio Ambiente",
    resumo:
      "Os vereadores Policial Carmo e Paulo Bernardi protocolaram Projeto de Lei instituindo a campanha 'Dezembro Caramelo' no Calendário Oficial de Matão. O projeto usa a figura do cachorro vira-lata caramelo para combater o abandono e maus-tratos de animais (comuns nas férias de fim de ano), além de apoiar feiras de adoção responsável e mutirões de castração com protetores locais.",
    status: "Em Votação",
    impactoDireto:
      "Apoio a feiras de adoção responsável e fortalecimento de campanhas de castração e proteção animal nos bairros da cidade.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9042/dezembro-caramelo-busca-incentivar-adocao-de-animais-sem-raca-definida/",
  },
  {
    id: "camara-04",
    titulo: "Educação: Certificado Paulo Freire Homenageia Professores da Rede Municipal",
    data: "2026-10-29",
    tema: "Educação",
    resumo:
      "A Câmara realizou sessão solene comemorativa dos 20 anos do Certificado Educador Paulo Freire (Decreto Legislativo nº 11/2006, do vereador Cidinho). Foram homenageados três professores indicados pelo Conselho Municipal de Educação, com destaque para José Renato Borges Pereira (Zé Renato), professor de Educação Física da E.M. Adelino Bordignon por mais de 31 anos e pioneiro na inclusão e esporte paralímpico.",
    status: "Aprovado",
    impactoDireto:
      "Valorização pública e reconhecimento oficial do trabalho de educadores que dedicam décadas à inclusão escolar de crianças e jovens em Matão.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9044/certificado-educador-paulo-freire-reconhece-tres-professores-da-rede-municipal/",
  },
  {
    id: "camara-05",
    titulo: "Cidadania e Memória: Denominação da Avenida Liz Mendes no Villa Flora",
    data: "2026-10-27",
    tema: "Cultura",
    status: "Aprovado",
    resumo:
      "No 14º Pequeno Expediente de 2026, a Câmara realizou a solenidade de entrega da placa de denominação da Avenida Liz Mendes (antiga Avenida 01 do loteamento Villa Flora). A homenagem foi instituída pela Lei Ordinária nº 6.436/2026, de autoria do vereador Roberto Hiro, eternizando a memória da menina e a dedicação de sua família na luta pela saúde infantil.",
    status: "Aprovado",
    impactoDireto:
      "Oficialização de endereço público no bairro Villa Flora em homenagem à memória e conscientização sobre cuidados de saúde na infância.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/noticias/0/3/9043/camara-homenageia-a-pequena-liz-mendes-com-denominacao-de-avenida-no-villa-flora/",
  },
  {
    id: "camara-06",
    titulo: "Plenário: Transmissão da 37ª Sessão Ordinária da Câmara Municipal de Matão",
    data: "2026-10-27",
    tema: "Transparência",
    status: "Aprovado",
    resumo:
      "Gravação oficial na íntegra da 37ª Sessão Ordinária realizada em 27/10/2026. O vídeo registra a leitura do expediente, votações de requerimentos de cobrança aos secretários municipais e os pronunciamentos dos vereadores sobre iluminação pública, trânsito e zeladoria nos bairros de Matão.",
    impactoDireto:
      "Acesso transparente e irrestrito ao vídeo completo da sessão para que qualquer cidadão fiscalize as falas e votos de cada parlamentar.",
    linkOficial:
      "https://www.camaramatao.sp.gov.br/portal/0/galeria-de-videos/1268/37-sessao-ordinaria-da-camara-municipal-de-matao-realizada-em-27102026",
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
