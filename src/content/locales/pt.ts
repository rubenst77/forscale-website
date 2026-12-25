import type { Dictionary } from "@/content/locales/en";

/**
 * Português para Portugal e Brasil ao mesmo tempo. Evitar palavras que mudam de um país para o outro:
 * equipa/equipe, contacto/contato, utilizador/usuário, ecrã/tela, registo/registro, telemóvel/celular, "está a fazer"/"está fazendo".
 */
export const pt: Dictionary = {
  ogLocale: "pt_PT",
  dateLocale: "pt-PT",
  site: {
    title: "ForScale AI | Inteligência artificial para empresas",
    description:
      "A ForScale cria agentes de IA e automações que cuidam dos processos diários da sua empresa. Agende uma consultoria de IA gratuita.",
    heading: "Sistemas de IA para empresas que querem crescer.",
    caption: "O que fazemos pelas empresas",
    sentence: "Criamos agentes de IA que cuidam dos processos do dia a dia.",
  },
  nav: {
    about: "Quem somos",
    news: "Artigos",
    work: "Projetos",
    contact: "Agendar reunião",
    byForScale: "da ForScale",
    button: "Iniciar uma conversa",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    home: "Ir para o início",
    symbol: "Sobre a ForScale",
    language: "Idioma",
  },
  booking: {
    label: "Agendar consultoria gratuita",
    note: "30 minutos, sem custos e sem compromisso.",
  },
  home: {
    words: ["Agentes de IA", "Automação", "Marketing", "Integrações", "Dashboards", "Aplicações web", "Odoo + IA", "Capacitação"],
    scrollDown: "Descer na página",
    model: {
      title: "Há trabalho na\nsua empresa que\na IA já pode fazer.",
      subtitle:
        "Cada hora gasta em processos manuais é uma hora a menos para fazer a empresa crescer. Criamos os sistemas que assumem o trabalho de rotina.",
      marketing: {
        title: "Escale o seu marketing com IA",
        body: "Integramos IA diretamente nos seus processos de marketing para encontrar os próximos clientes, criar campanhas personalizadas e automatizar o follow-up. O que era trabalho manual passa a ser um motor de crescimento previsível.",
        link: "Conhecer a XLead",
      },
      operations: {
        title: "Automatize as suas operações",
        body: "Criamos agentes de IA adaptados à sua empresa, capazes de automatizar quase todas as tarefas repetitivas, em qualquer departamento.",
      },
      tools: {
        title: "Crie as suas ferramentas digitais",
        body: "Desenvolvemos sites, portais e sistemas internos, integrados com o software que a sua empresa já usa.",
      },
    },
    partners: {
      title: "A melhor IA, integrada com as suas ferramentas.",
      body: "Levamos os melhores modelos de IA para os sistemas que a sua empresa já usa. As ferramentas são as mesmas, e passam a fazer mais do trabalho.",
    },
    consultation: {
      eyebrow: "Consultoria de IA gratuita",
      title: "Mostre como a sua empresa trabalha. Mostramos o que a IA pode fazer.",
      body: "Apresente a sua empresa e os seus processos. Explicamos o que pode ser automatizado, como o faríamos e por onde começar.",
      steps: [
        {
          title: "Analisamos os seus processos",
          body: "Na consultoria gratuita, vemos como a sua empresa funciona e onde a IA pode ajudar.",
        },
        {
          title: "Implementamos a solução",
          body: "Desenvolvemos os agentes e as automações, com ligação aos seus sistemas.",
        },
        {
          title: "Capacitamos as pessoas",
          body: "Quem vai usar as novas ferramentas aprende com exemplos reais da sua empresa.",
        },
      ],
    },
    links: {
      label: "Mais sobre a ForScale",
      work: { title: "Projetos", body: "Sites, plataformas e automações que já desenvolvemos." },
      news: { title: "Artigos e ideias", body: "Guias e comparações escritos pela ForScale." },
    },
  },
  about: {
    seoTitle: "Quem somos | ForScale AI",
    description:
      "Desde 2021, a ForScale ajuda empresas de vários países a crescer com sites, plataformas, automações e agentes de IA.",
    eyebrow: "Sobre a ForScale",
    title: "Desde 2021, ajudamos empresas a crescer com melhor tecnologia.",
    paragraphs: [
      "Tudo começou com sites e plataformas online. Depois, os clientes pediram ajuda com o que vem a seguir: encontrar compradores, responder a cada pedido e manter o trabalho em andamento todos os dias.",
      "Os nossos projetos passam por empresas de vários países, do Brasil à Europa. Cada uma tem a sua forma de trabalhar, por isso o primeiro passo é sempre entender como tudo funciona hoje.",
      "Agora, criamos agentes de IA e automações que assumem o trabalho de rotina. A XLead, a nossa própria plataforma para encontrar e abordar novos clientes, nasceu desse caminho.",
    ],
    timelineLabel: "A ForScale desde 2021",
    timeline: [
      {
        title: "Tudo começou com sites.",
        items: [
          { year: "2021", text: "Os primeiros projetos foram sites e plataformas online, para ajudar empresas a vender e a crescer." },
          { year: "2022", text: "Os primeiros projetos foram sites e plataformas online, para ajudar empresas a vender e a crescer." },
        ],
      },
      {
        title: "Depois, os sistemas por trás deles.",
        items: [
          { year: "2023", text: "Os clientes precisavam de mais do que um site. Vendas, operações e produtos digitais passaram a andar juntos." },
          { year: "2024", text: "Os clientes precisavam de mais do que um site. Vendas, operações e produtos digitais passaram a andar juntos." },
          { year: "2025", text: "Projetos com empresas de vários países, do Brasil à Europa, para integrar as ferramentas que usam todos os dias." },
        ],
      },
      {
        title: "Agora, a IA faz o trabalho de rotina.",
        items: [
          { year: "2026", text: "Chega a XLead, a nossa plataforma para encontrar novos clientes e falar com quem decide." },
          { year: "Hoje", text: "Criamos agentes de IA e automações que cuidam dos processos diários, para sobrar tempo para crescer." },
        ],
      },
    ],
    closing: "Vamos fazer a sua empresa crescer com IA?",
  },
  work: {
    title: "Projetos",
    heading: "Sites, plataformas e agentes de IA que já desenvolvemos.",
    seoTitle: "Projetos de IA, automação e sites | ForScale AI",
    description:
      "Projetos da ForScale: a plataforma XLead e os sites, a automação de marketing e os agentes de IA que desenvolvemos para a FAS-Technology.",
    website: "Site",
    ctaTitle: "O que gostaria de automatizar?",
    ctaBody: "Conte como a sua empresa trabalha hoje. Numa consultoria gratuita, mostramos onde a IA pode ajudar e por onde começar.",
    more: "Mais projetos",
  },
  news: {
    title: "Artigos",
    heading: "Artigos e guias escritos pela ForScale.",
    seoTitle: "Artigos e guias sobre IA e vendas B2B | ForScale AI",
    description: "Guias e comparações sobre dados B2B, ferramentas de vendas e IA para empresas em crescimento, escritos pela ForScale.",
    categories: { comparisons: "Comparações", guides: "Guias" },
    all: "Todos",
    searchLabel: "Pesquisar artigos",
    searchPlaceholder: "Pesquisar artigos...",
    empty: "Nenhum artigo corresponde à pesquisa.",
    pagination: "Páginas",
    previous: "Página anterior",
    next: "Página seguinte",
    page: "Página",
    back: "Voltar aos artigos",
    minutes: "min de leitura",
    summary: "Em resumo",
    questions: "Perguntas frequentes",
    updated: "Atualizado em",
    toc: "Neste artigo",
    table: "Tabela comparativa",
    more: "Leia também",
    role: "Programming Manager, ForScale",
    bio: "Ruben Silva é Programming Manager na ForScale, com formação em ciência de computadores, e lidera o desenvolvimento da XLead para vendas B2B.",
    ctaTitle: "Encontre os seus próximos clientes com a XLead.",
    ctaBody: "Pesquise empresas em 180 países, chegue a quem decide com dados verificados e exporte tudo para o seu CRM.",
    ctaButton: "Ver planos",
  },
  contact: {
    seoTitle: "Agende uma consultoria de IA gratuita | ForScale AI",
    description:
      "Agende uma reunião gratuita de 30 minutos com a ForScale, escreva para admin@forscale.ai ou envie uma mensagem. Dizemos o que a IA pode fazer pela sua empresa.",
    eyebrow: "Fale com a ForScale",
    title: "Vamos falar sobre a sua empresa.",
    lead: "Agende uma reunião, escreva um e-mail ou envie uma mensagem. Escolha o que for mais fácil.",
    meetingTitle: "Consultoria de IA gratuita",
    meetingBody:
      "30 minutos no Google Meet. Mostre como a sua empresa trabalha e dizemos o que pode ser automatizado e por onde começar.",
    meetingButton: "Agendar reunião gratuita",
    preferEmail: "Prefere e-mail?",
    formTitle: "Envie uma mensagem",
    form: {
      name: "Nome",
      namePlaceholder: "Ana Martins",
      email: "E-mail",
      emailPlaceholder: "ana@empresa.com",
      role: "Cargo",
      rolePlaceholder: "Diretora de operações",
      company: "Empresa",
      companyPlaceholder: "Nome da empresa",
      needs: "Como podemos ajudar?",
      needsPlaceholder: "O que gostaria de melhorar, e como é feito hoje?",
      timeline: "Para quando?",
      timelines: ["O mais breve possível", "Este trimestre", "Este ano", "Ainda não sei"],
      source: "Como conheceu a ForScale?",
      sources: ["LinkedIn", "Google", "Um amigo", "Outro"],
      send: "Enviar mensagem",
      sending: "Um momento...",
      sentTitle: "Obrigado pela mensagem.",
      sentBody: "Já chegou à ForScale. A resposta segue em breve para o seu e-mail.",
      error: "A mensagem não foi enviada. Tente novamente ou escreva para",
      privacy: "Usamos estes dados apenas para responder. Consulte a nossa",
      privacyLink: "Política de Privacidade",
    },
  },
  footer: {
    company: "Empresa",
    product: "Produto",
    ask: "Pergunte a uma IA sobre a ForScale",
    askOne: "Perguntar ao {name}",
    askOneLabel: "Perguntar ao {name} sobre a ForScale",
    questions: ["O que faz a ForScale Technologies (forscale.ai)?", "O que é a XLead da ForScale?"],
    terms: "Termos de Serviço",
    privacy: "Política de Privacidade",
  },
  legal: {
    updated: "Última atualização:",
    privacy: { title: "Política de Privacidade", description: "Como a ForScale usa e protege os seus dados pessoais." },
    terms: { title: "Termos de Serviço", description: "As condições de uso do site da ForScale." },
  },
  notFound: {
    label: "Página não encontrada",
    title: "Esta página não existe.",
    body: "Pode ter mudado de lugar, ou o endereço pode ter um erro.",
    button: "Voltar ao início",
  },
};
