import type { SubjectId } from "@/lib/contact/validate";

export type ServiceId = Exclude<SubjectId, "outro">;

export type ServiceCopy = {
  id: ServiceId;
  path: string;
  index: string;
  navLabel: string;
  homeTitle: string;
  homeText: string;
  homeLink: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: { index: string; title: string; body: string }[];
  where: string[];
  xlead?: { title: string; body: string };
  followTitle?: string;
  follow: string[];
  method?: { title: string; steps: { title: string; text: string }[] };
  related?: { href: string; label: string };
  closeTitle: string;
  closeText: string;
};

export const homeMeta = {
  title: "IA e tecnologia para empresas em Portugal • ForScale",
  description:
    "Conheça os três pilares da ForScale. Desenvolvimento comercial, automação com inteligência artificial e criação de websites e aplicações para empresas.",
};

export const home = {
  lineOne: "Inteligência artificial",
  lineTwo: "para empresas",
  lead: "Consultoria e soluções digitais à medida da sua empresa.",
  primary: "Agendar reunião",
  secondary: "Ver as três áreas",
  heroImageAlt: "Três pessoas a analisar informação num portátil durante uma reunião de trabalho.",
  heroCard: {
    label: "Exemplo ilustrativo",
    steps: [
      { title: "Pedido recebido", detail: "Email" },
      { title: "Dados identificados", detail: "Produto, medidas e prazo" },
      { title: "Pronto para revisão", detail: "Equipa comercial" },
    ],
  },
  pillarsTitle: "Três áreas de trabalho",
  pillars: [
    {
      service: "comercial",
      anchor: "capitulo-comercial",
      title: "Desenvolvimento comercial",
      benefit: "Encontrar e acompanhar novos clientes.",
    },
    {
      service: "eficiencia-operacional",
      anchor: "capitulo-eficiencia",
      title: "Eficiência operacional",
      benefit: "Libertar a equipa de tarefas repetitivas.",
    },
    {
      service: "presenca-digital",
      anchor: "capitulo-presenca",
      title: "Presença digital",
      benefit: "Apresentar a empresa e facilitar o contacto.",
    },
  ] as const,
  commercialSteps: [
    { title: "Pesquisa de empresas", text: "Definimos consigo os mercados a explorar e o perfil das empresas que pretende conquistar." },
    { title: "Identificação de contactos", text: "Na XLead, cada empresa fica ligada às pessoas e funções com quem faz sentido falar." },
    { title: "Listas comerciais", text: "A sua equipa organiza os contactos, acompanha o estado de cada um e exporta quando precisar." },
  ],
  commercialNote: "Demonstração ilustrativa com empresas fictícias, baseada nas funções da XLead.",
  automation: {
    sources: [
      { icon: "mail", kind: "Email", title: "Pedido de orçamento" },
      { icon: "doc", kind: "Documento", title: "Medidas da estante" },
      { icon: "app", kind: "Aplicação", title: "Formulário do site" },
    ] as const,
    note: "Demonstração ilustrativa. A pessoa confirma antes de o pedido seguir.",
    replay: "Rever demonstração",
  },
  presenceNote: "Conceito demonstrativo criado pela ForScale. Não é um projeto de cliente.",
  methodTitle: "Da primeira conversa à implementação",
  steps: [
    { title: "Diagnóstico", text: "Começamos por conhecer a sua operação. Analisamos os processos, as ferramentas e a informação que circula entre equipas para identificar onde faz sentido aplicar inteligência artificial." },
    { title: "Implementação", text: "Desenvolvemos a solução, integramo-la nos sistemas da empresa e testamo-la com as pessoas que a vão utilizar." },
    { title: "Formação", text: "Trabalhamos com a sua equipa sobre situações reais do dia a dia, para que saiba utilizar a solução com autonomia e reconhecer quando é preciso intervir." },
  ],
  diagnosisImageAlt: "Duas pessoas a mapear um processo num quadro branco.",
  trainingImageAlt: "Uma equipa reunida em torno de um portátil num laboratório de engenharia.",
  inviteImageAlt: "Um profissional a consultar um tablet num armazém.",
  finalTitle: "Descubra onde a inteligência artificial pode fazer a diferença na sua empresa.",
  finalText: "Numa primeira reunião gratuita e sem compromisso, analisamos os seus processos e identificamos oportunidades concretas de melhoria.",
  finalCta: "Agendar consulta gratuita",
  proofTitle: "Trabalho desenvolvido com os nossos clientes",
  proofLink: "Ver portefólio",
};

export const mainNav = [
  { href: "/exemplos", label: "Exemplos" },
  { href: "/portfolio", label: "Portefólio" },
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/artigos", label: "Blog" },
] as const;

export const services: ServiceCopy[] = [
  {
    id: "comercial",
    path: "/solucoes/comercial",
    index: "01",
    navLabel: "Comercial",
    homeTitle: "Angariação de novos clientes",
    homeText:
      "Definimos consigo os mercados a explorar e o perfil das empresas que pretende conquistar. Com a XLead, a nossa plataforma de prospeção B2B, reunimos a pesquisa de empresas, a identificação de contactos e a organização de listas comerciais num só lugar.",
    homeLink: "Conhecer a consultoria comercial",
    metaTitle: "Prospeção B2B e desenvolvimento comercial • ForScale",
    metaDescription:
      "Identifique mercados, pesquise empresas e decisores e organize a carteira e o acompanhamento comercial com a ForScale.",
    h1: "Desenvolvimento comercial e angariação de clientes",
    intro:
      "Entrar num novo mercado começa por saber que empresas abordar, com quem falar e quando retomar o contacto. Apoiamos a sua equipa em cada uma destas etapas.",
    sections: [
      {
        index: "01",
        title: "Encontrar potenciais clientes",
        body: "Definimos consigo o perfil de empresa que procura. Pesquisamos por setor, região e dimensão e reunimos os contactos profissionais disponíveis numa lista que a sua equipa pode trabalhar. Se pretende chegar a empresas de metalomecânica na região de Aveiro, por exemplo, a pesquisa começa por esses critérios.",
      },
      {
        index: "02",
        title: "Organizar a carteira e acompanhar oportunidades",
        body: "Reunimos os contactos existentes, identificamos registos repetidos e organizamos a carteira por mercado, responsável e fase da relação comercial. A equipa consegue ver a quem já apresentou uma proposta, quem aguarda resposta e que clientes faz sentido voltar a contactar.",
      },
      {
        index: "03",
        title: "Preparar a abordagem comercial",
        body: "Ajudamos a definir o que dizer a cada grupo de empresas e a planear os contactos seguintes. Uma resposta, um pedido de informação ou uma reunião passam a ter um responsável e um próximo passo. A frequência de pesquisa e atualização é acordada para cada projeto.",
      },
    ],
    where: [
      "Mercados novos com pouca informação disponível.",
      "Contactos dispersos por ficheiros e caixas de email.",
      "Propostas que ficam por acompanhar.",
      "Carteiras de clientes sem uma data de próximo contacto.",
    ],
    xlead: {
      title: "Uma ferramenta desenvolvida pela ForScale",
      body: "A XLead nasceu do nosso trabalho em prospeção entre empresas. Reúne a pesquisa de empresas, a identificação de contactos e a organização de listas comerciais no mesmo lugar.",
    },
    followTitle: "Como começa o trabalho",
    follow: [
      "Escolhemos consigo um mercado e um perfil de cliente. Preparamos uma primeira seleção e a sua equipa avalia a relevância dos contactos. Com esse critério afinado, definimos o formato de entrega e o acompanhamento de que precisa.",
    ],
    closeTitle: "Que mercado quer desenvolver?",
    closeText:
      "Na primeira reunião, podemos partir de um setor, de um país ou de um exemplo de cliente que gostaria de conquistar.",
  },
  {
    id: "eficiencia-operacional",
    path: "/solucoes/eficiencia-operacional",
    index: "02",
    navLabel: "Eficiência operacional",
    homeTitle: "Automatização de processos e agentes de IA",
    homeText:
      "Automatizamos tarefas repetitivas e ligamos as ferramentas que a sua equipa já utiliza. Desenvolvemos agentes de inteligência artificial para consultar documentação interna, organizar informação e apoiar o trabalho diário de diferentes departamentos.",
    homeLink: "Explorar soluções de automatização",
    metaTitle: "Automação de processos e agentes de IA • ForScale",
    metaDescription:
      "Ligue as ferramentas da sua empresa, automatize tarefas e prepare a equipa para utilizar agentes de IA no trabalho diário.",
    h1: "Inteligência artificial aplicada às operações",
    intro:
      "Desenvolvemos automações e agentes de IA para as tarefas que ocupam as suas equipas todos os dias. Começamos por acompanhar um processo real e perceber onde se perde tempo, informação ou capacidade de resposta.",
    sections: [
      {
        index: "01",
        title: "Automatizar tarefas entre ferramentas",
        body: "Um pedido chega por email, alguém copia os dados para uma folha de cálculo e outra pessoa volta a introduzi-los no sistema de gestão. Ligamos estas etapas para que o pedido seja registado uma vez e chegue à pessoa que o vai tratar.",
      },
      {
        index: "02",
        title: "Criar agentes de IA para a equipa",
        body: "Um agente pode consultar documentação interna, extrair os dados de uma encomenda ou preparar uma resposta com base nas condições comerciais da empresa. Definimos consigo as fontes que pode consultar, as ações que pode executar e o momento em que uma pessoa deve rever o trabalho.",
      },
      {
        index: "03",
        title: "Reunir dados para decidir",
        body: "Quando vendas, pedidos e entregas estão em ferramentas diferentes, preparar um relatório pode ocupar uma manhã. Reunimos os dados relevantes e construímos uma vista que a equipa possa consultar, com a origem dos números e a data de atualização.",
      },
    ],
    where: [
      "Introdução repetida de dados.",
      "Documentos por classificar.",
      "Aprovações que ficam paradas numa caixa de entrada.",
      "Relatórios que exigem juntar vários ficheiros.",
      "Informação interna difícil de encontrar.",
    ],
    followTitle: "",
    follow: [],
    method: {
      title: "Do primeiro teste à utilização diária",
      steps: [
        {
          title: "Diagnóstico",
          text: "Acompanhamos uma tarefa com quem a executa. Registamos as etapas, as exceções e o tempo que hoje exige.",
        },
        {
          title: "Implementação",
          text: "Ligamos as ferramentas e testamos com exemplos da empresa, incluindo casos em que faltam dados ou é necessária aprovação.",
        },
        {
          title: "Formação",
          text: "A equipa pratica na plataforma com situações do seu dia a dia. Aprende a confirmar o resultado, corrigir uma exceção e saber a quem recorrer.",
        },
        {
          title: "Avaliação",
          text: "Comparamos um indicador escolhido no início, como o tempo por pedido ou o número de correções manuais, quando há dados que permitam a comparação.",
        },
      ],
    },
    related: { href: "/exemplos#operacoes", label: "Ver exemplos de automação" },
    closeTitle: "Que processo faria sentido simplificar primeiro?",
    closeText:
      "Traga um exemplo à reunião. Podemos olhar para as etapas consigo e identificar onde uma automação seria útil.",
  },
  {
    id: "presenca-digital",
    path: "/solucoes/presenca-digital-aplicacoes",
    index: "03",
    navLabel: "Presença digital e aplicações",
    homeTitle: "Websites à medida da sua empresa",
    homeText:
      "Criamos websites que apresentam a sua empresa, dão destaque aos seus serviços e tornam o contacto simples. Da estrutura das páginas ao design e ao desenvolvimento, cada decisão parte do que os seus clientes precisam de encontrar.",
    homeLink: "Conhecer a área de presença digital",
    metaTitle: "Websites profissionais e aplicações para empresas • ForScale",
    metaDescription:
      "Websites, portais de cliente e aplicações internas concebidos a partir dos serviços e dos processos da sua empresa.",
    h1: "Websites profissionais e aplicações para empresas",
    intro:
      "Um website ajuda um cliente a escolher a sua empresa. Uma aplicação pode acompanhá-lo depois da escolha. Desenhamos e desenvolvemos ambos a partir do que cada pessoa precisa de fazer.",
    sections: [
      {
        index: "01",
        title: "Apresentar a empresa e os seus serviços",
        body: "Organizamos a oferta, escrevemos as páginas e damos espaço ao trabalho que já realizou. Estruturamos os conteúdos para a pesquisa no Google e desenhamos um percurso simples até ao pedido de orçamento, à marcação ou ao contacto comercial.",
      },
      {
        index: "02",
        title: "Criar aplicações para clientes e equipas",
        body: "Uma área de cliente para consultar documentos. Uma aplicação para registar intervenções no terreno. Um portal para acompanhar pedidos. Definimos os utilizadores, as permissões e as funções de que o negócio precisa antes de começar o desenvolvimento.",
      },
      {
        index: "03",
        title: "Ligar a experiência digital à operação",
        body: "Um pedido feito no website pode entrar diretamente no sistema comercial. Uma atualização da equipa pode ficar disponível na área de cliente. Estudamos as integrações para que a informação acompanhe o serviço, desde o primeiro contacto até à entrega.",
      },
    ],
    where: [
      "Um site que deixou de representar a empresa.",
      "Clientes que telefonam para saber o estado de um pedido.",
      "Formulários cujas respostas têm de ser copiadas à mão.",
      "Equipas que precisam de aceder à mesma informação no escritório e no terreno.",
    ],
    followTitle: "Como desenhamos a solução",
    follow: [
      "Identificamos quem vai usar o website ou a aplicação, desenhamos os percursos principais e apresentamos uma versão navegável. Testamos esses percursos com a equipa antes de fechar o desenvolvimento e preparar a entrada em funcionamento.",
    ],
    related: { href: "/portfolio", label: "Ver portefólio" },
    closeTitle: "Que serviço gostaria de disponibilizar online?",
    closeText:
      "Podemos começar pelo seu website atual ou por uma funcionalidade que hoje faz falta aos seus clientes.",
  },
];

export function getService(id: ServiceId): ServiceCopy {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Missing service ${id}`);
  return service;
}

export const examplesPage = {
  title: "Exemplos de automação e IA nas empresas • ForScale",
  description:
    "Explore exemplos de pedidos, documentos e contactos comerciais. Experimente os percursos com dados de demonstração.",
  h1: "Exemplos de aplicação nas empresas",
  intro:
    "Explore situações de trabalho e veja como uma solução da ForScale pode ser aplicada em cada uma. As demonstrações usam dados fictícios.",
  items: [
    {
      id: "operacoes",
      title: "Do email ao pedido de orçamento",
      experience: "Abre um email de demonstração, confirma os dados do pedido e depois retira a medida.",
      outcome:
        "Com dados completos o pedido fica pronto para revisão. Se faltar a medida, fica assinalado o que é preciso esclarecer.",
      pillar: "eficiencia-operacional" as const,
      pillarLabel: "Eficiência operacional",
    },
    {
      id: "contactos",
      title: "Da pesquisa à lista de contactos",
      experience: "Escolhe setor e país e seleciona empresas fictícias para uma lista.",
      outcome: "Uma lista com empresa, função a contactar e próximo passo. Os campos sem dados ficam identificados.",
      pillar: "comercial" as const,
      pillarLabel: "Comercial",
    },
    {
      id: "relatorio",
      title: "Dos ficheiros ao relatório",
      experience: "Altera o período de um conjunto de pedidos de exemplo.",
      outcome: "O total e os registos correspondentes mudam em conjunto. Pode consultar a origem do número.",
      pillar: "eficiencia-operacional" as const,
      pillarLabel: "Eficiência operacional",
    },
    {
      id: "acompanhamento",
      title: "Do website ao acompanhamento do pedido",
      experience: "Faz um pedido fictício e abre a vista da equipa.",
      outcome: "Vê a confirmação do visitante e o registo que a equipa recebe.",
      pillar: "presenca-digital" as const,
      pillarLabel: "Presença digital e aplicações",
    },
  ],
};

export const portfolioPage = {
  title: "Portefólio de projetos • ForScale",
  description:
    "Conheça projetos realizados pela ForScale e veja o que foi desenvolvido para as empresas que acompanhamos.",
  h1: "Projetos ForScale",
  intro: "Conheça o trabalho que desenvolvemos e a forma como cada empresa o utiliza.",
  cta: "Falar sobre um projeto semelhante",
};

export const aboutPage = {
  title: "Quem somos • ForScale Technologies",
  description:
    "Conheça o percurso da equipa desde 2023 e a nossa abordagem aos projetos comerciais, operacionais e digitais.",
  h1: "A ForScale",
  intro:
    "O nosso percurso começou em 2023. Trabalhamos com empresas que querem desenvolver a sua atividade comercial, melhorar a forma como as equipas trabalham ou prestar um serviço online. Reunimos estas três áreas na ForScale porque, num projeto real, estão muitas vezes ligadas.",
  missionTitle: "A nossa missão",
  mission:
    "Pôr a tecnologia ao serviço de quem gere e de quem executa. Para nós, um projeto tem valor quando alguém consegue dar seguimento a uma venda, resolver um pedido ou servir um cliente com mais facilidade.",
  workTitle: "Como trabalhamos",
  principles: [
    {
      title: "Proximidade",
      text: "Sentamo-nos com as pessoas que conhecem o trabalho por dentro. Muitas vezes, a decisão mais importante de um projeto surge dessa conversa.",
    },
    {
      title: "Clareza",
      text: "Definimos o que vamos entregar, quem vai utilizar a solução e como saberemos que está pronta.",
    },
    {
      title: "Autonomia",
      text: "Testamos com a equipa e mostramos como utilizar a solução nos casos que encontra todos os dias.",
    },
  ],
  cta: "Fale com a nossa equipa",
};

export const articlesPage = {
  title: "Artigos sobre IA, vendas e tecnologia • ForScale",
  description:
    "Guias para quem gere empresas. Leia sobre prospeção comercial, automação de processos, websites e aplicações.",
  h1: "Artigos da ForScale",
  intro:
    "Ideias e guias sobre desenvolvimento comercial, inteligência artificial e criação de serviços digitais, escritos para quem toma decisões nas empresas.",
  xlead:
    "As comparações de produto da XLead estão identificadas à parte, no blog XLead.",
  xleadLink: "Abrir o blog XLead",
};

export const bookPage = {
  title: "Agendar reunião com a ForScale",
  description:
    "Escolha um horário para uma primeira conversa gratuita de 30 minutos ou envie uma mensagem à equipa da ForScale.",
  h1: "Agendar uma reunião com a ForScale",
  intro:
    "Escolha um horário para uma primeira conversa de 30 minutos, gratuita e sem compromisso. Se preferir apresentar o projeto por escrito, envie-nos uma mensagem.",
  calendarTitle: "Escolher dia e hora",
  calendarText: "Consulte os horários disponíveis na nossa agenda.",
  calendarCta: "Escolher horário no Google Calendar",
  calendarNote: "O botão abre o Google Calendar numa janela nova. A confirmação da reunião fica nesse serviço.",
  messageTitle: "Enviar uma mensagem",
  messageText: "Descreva o que pretende melhorar. A nossa equipa responde por email.",
  messageCta: "Escrever mensagem",
  emailLead: "Também pode escrever para",
  copy: "Copiar email",
  copied: "Email copiado",
  copyFailed: "Não foi possível copiar. Selecione o endereço.",
  privacy: "Utilizamos estes dados para responder ao seu pedido. Consulte a Política de Privacidade.",
  submit: "Enviar mensagem",
  sending: "A enviar…",
};

export const legalMeta = {
  privacyTitle: "Política de Privacidade • ForScale Technologies",
  privacyDescription:
    "Informação sobre o tratamento de dados pessoais no website ForScale e sobre o exercício dos seus direitos.",
  cookiesTitle: "Política de Cookies • ForScale Technologies",
  cookiesDescription:
    "Consulte a informação sobre cookies e tecnologias semelhantes utilizados no website da ForScale.",
  updated: "18 de novembro de 2026",
};

export const publicPtPaths = [
  "/",
  "/solucoes/comercial",
  "/solucoes/eficiencia-operacional",
  "/solucoes/presenca-digital-aplicacoes",
  "/exemplos",
  "/portfolio",
  "/quem-somos",
  "/artigos",
  "/book",
  "/politica-de-privacidade",
  "/politica-de-cookies",
] as const;

export const pillarLabels: Record<ServiceId, string> = {
  comercial: "Comercial",
  "eficiencia-operacional": "Eficiência operacional",
  "presenca-digital": "Presença digital e aplicações",
};
