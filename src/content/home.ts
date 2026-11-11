// Central copy + demo scripts for the homepage.
// All figures are illustrative examples, never attributed to real clients.

export const hero = {
  lines: ["Menos trabalho manual", "na sua empresa."],
  lead: "Criamos websites, automações e aplicações à medida para empresas em Portugal. Para organizar pedidos, reunir informação e deixar de copiar os mesmos dados de uma ferramenta para outra.",
  primaryCta: "Marcar uma conversa",
  secondaryCta: "Ver demonstrações",
} as const;

export const whatWeBuild = {
  eyebrow: "Soluções",
  titleLines: ["Em que parte do trabalho", "precisa de ajuda?"],
  sub: "Mostre-nos uma tarefa que dá trabalho à equipa. Começamos por perceber como a faz hoje e o que precisa de mudar.",
  items: [
    { id: "ai", index: "01", title: "Aplicações e integrações", text: "Uma ferramenta para gerir pedidos, tarefas e aprovações da sua equipa." },
    { id: "data", index: "02", title: "Dados e dashboards", text: "Os números de que precisa, sem juntar folhas de cálculo à mão." },
    { id: "automation", index: "03", title: "Automação de tarefas", text: "Informação que passa entre ferramentas sem ser copiada várias vezes." },
    { id: "websites", index: "04", title: "Websites", text: "Um site que explica o que faz e facilita o contacto de quem precisa de si." },
  ],
} as const;

export const aiIntegration = {
  eyebrow: "Integrações e aplicações",
  titleLines: ["A informação certa", "no seu processo."],
  sub: "Criamos ferramentas para o trabalho que a sua equipa precisa de fazer. Se fizer sentido usar IA, definimos primeiro que dados pode consultar e que decisões precisam de aprovação.",
  capabilities: [
    "Consultar informação da empresa",
    "Analisar dados de atividade",
    "Pesquisar informação interna",
    "Preparar documentos e resumos",
    "Organizar registos e tarefas",
    "Definir ações e aprovações",
    "Avaliar assistentes internos",
    "Ligar ferramentas com acesso autorizado",
  ],
  demo: [
    {
      question: "Que pedidos de orçamento estão por responder?",
      count: 3,
      countLabel: "pedidos na amostra",
      metric: "Operações",
      metricLabel: "Equipa responsável",
      actions: ["Ver pedidos", "Rever próxima ação"],
    },
    {
      question: "Mostra a faturação por mercado nesta amostra.",
      count: 4,
      countLabel: "mercados na amostra",
      metric: "Dados fictícios",
      metricLabel: "Exemplo de consulta",
      actions: ["Abrir painel", "Conferir dados"],
    },
    {
      question: "Prepara um resumo dos pedidos em aberto.",
      count: 4,
      countLabel: "pedidos resumidos",
      metric: "Por rever",
      metricLabel: "Validação da equipa",
      actions: ["Rever resumo", "Abrir pedidos"],
    },
  ],
} as const;

export const dataDashboards = {
  eyebrow: "Dados e dashboards",
  titleLines: ["Os seus números,", "com uma origem clara."],
  sub: "Juntamos a informação que está em ficheiros e sistemas diferentes. O painel mostra de onde vêm os números, quando foram atualizados e como são calculados.",
  capabilities: [
    "Bases de dados à medida",
    "Consolidação de fontes",
    "Dashboards com atualização acordada",
    "Análise de atividade comercial",
    "Relatórios de gestão",
    "Indicadores definidos com a equipa",
    "Validação de dados e limites",
  ],
  metrics: [
    { label: "Faturação na amostra", value: 2210000, prefix: "€", format: "compact" as const },
    { label: "Mercados", value: 4, format: "int" as const },
    { label: "Espanha e França", value: 1080000, prefix: "€", format: "compact" as const },
    { label: "Peso de Portugal", value: 38.0, suffix: "%", format: "decimal" as const },
  ],
  revenueByMarket: [
    { country: "Portugal", revenue: 840000 },
    { country: "Espanha", revenue: 610000 },
    { country: "França", revenue: 470000 },
    { country: "Alemanha", revenue: 290000 },
  ],
  yoy: "Amostra fictícia",
  queries: [
    {
      question: "Qual é o mercado com mais faturação?",
      highlight: "Portugal",
      insight: [
        "Portugal tem o maior valor desta amostra: 840 000 €.",
        "Representa 38% do total de 2 210 000 €.",
        "Os quatro mercados estão representados no gráfico.",
      ],
    },
    {
      question: "Quanto somam Espanha e França?",
      highlight: "Espanha",
      insight: [
        "Espanha e França somam 1 080 000 €.",
        "610 000 € de Espanha e 470 000 € de França.",
        "Em conjunto, representam 48,9% da amostra.",
      ],
    },
  ],
  caption: "DEMO com dados fictícios",
} as const;

export const automation = {
  eyebrow: "Automação de processos",
  titleLines: ["Menos cópias entre", "as suas ferramentas."],
  sub: "Um pedido chega, fica registado e é encaminhado para quem responde. Ligamos estas etapas e deixamos claro o que acontece quando falta informação ou alguma coisa falha.",
  flow: [
    { id: "inbox", label: "Entrada", title: "Novo pedido", body: "Precisamos de orçamento para 12 unidades." },
    { id: "ai", label: "Validação", title: "Informação organizada", body: "Produto: modelo demo. Quantidade: 12." },
    { id: "crm", label: "Registo", title: "Pedido registado", body: "Associado à empresa fictícia da demonstração" },
    { id: "sales", label: "Equipa", title: "Pronto para analisar", body: "A equipa comercial confirma os próximos passos" },
  ],
  integrations: [
    "ERP",
    "CRM",
    "Email",
    "Google Workspace",
    "Microsoft 365",
    "WhatsApp",
    "Websites",
    "APIs",
    "Bases de dados",
    "Software interno",
  ],
} as const;

export const websites = {
  eyebrow: "Websites e contacto",
  titleLines: ["Um site que facilita", "o próximo pedido."],
  sub: "Ajudamos quem visita o site a perceber o que a sua empresa faz, encontrar a informação de que precisa e entrar em contacto. Depois, o pedido tem de chegar à pessoa certa.",
  capabilities: [
    "Percursos de contacto",
    "Formulários claros",
    "Validação de informação",
    "Pedidos de orçamento",
    "Marcação de conversas",
    "Áreas de cliente",
    "Funções à medida",
    "Conteúdo em vários idiomas",
    "Encaminhamento de pedidos",
    "Integração com gestão comercial",
  ],
  intentOptions: ["Pedir orçamento", "Marcar uma conversa", "Pedir apoio técnico", "Conhecer os serviços"],
  form: [
    { label: "Empresa", value: "Empresa Exemplo DEMO" },
    { label: "Pedido", value: "Orçamento" },
    { label: "Serviço", value: "Manutenção" },
    { label: "Informação", value: "Descrição da tarefa" },
    { label: "Próximo passo", value: "Análise pela equipa" },
  ],
  systemLog: ["Campos verificados", "Pedido registado", "Responsável atribuído", "Aguarda resposta da equipa"],
} as const;

export const odoo = {
  eyebrow: "Odoo + AI",
  titleLines: ["Already using Odoo?", "Make it much smarter."],
  secondary: "Ask. Analyse. Act.",
  sub: "We integrate AI directly into Odoo so your team can interact with company information, generate reports and perform actions using natural language.",
  demos: [
    {
      question: "How much did we sell in France during the last six months?",
      analysis: "Reading sales orders · France · last 6 months",
      result: { headline: "€482,410 total sales", detail: "12.8% vs previous period. Best month: June, €96,420" },
      action: null,
    },
    {
      question: "Show quotations above €20,000 without activity in the last 7 days.",
      analysis: "Scanning open quotations · value > €20,000 · no activity 7d",
      result: { headline: "7 opportunities found", detail: "Atlas Industries €48,200 · Nova Lift €37,500 · Vertical Systems €31,800 \u2026" },
      action: null,
    },
    {
      question: "Create follow-up activities for all of them for tomorrow.",
      analysis: "Preparing activities · 7 opportunities · due tomorrow",
      result: { headline: "7 activities created.", detail: "Assigned to the account owners" },
      action: "executed",
    },
    {
      question: "Change the expected closing date of these opportunities to September 30.",
      analysis: "Updating records · 7 opportunities · close date to Sep 30",
      result: { headline: "7 opportunities updated.", detail: "Pipeline forecast recalculated" },
      action: "executed",
    },
  ],
} as const;

export const xlead = {
  eyebrow: "XLead by ForScale",
  titleLines: ["Need more", "B2B customers?"],
  secondary: "Meet XLead by ForScale.",
  sub: "Our B2B prospecting platform helps companies identify target businesses, find the right decision-makers and build structured sales pipelines.",
  steps: [
    { id: "find", label: "Find", title: "Discover companies matching your target market.", fields: ["Industry", "Country", "Company size", "Revenue", "Keywords"] },
    { id: "enrich", label: "Enrich", title: "Identify the people you need to reach.", fields: ["Company", "Decision maker", "Position", "Email", "LinkedIn"] },
    { id: "pipeline", label: "Build your pipeline", title: "Turn research into structured sales opportunities.", fields: ["Lead lists", "Campaigns", "AI sales CRM", "Excel & Odoo export"] },
  ],
  cta: "Explore XLead",
} as const;

export const finalCta = {
  titleLines: ["O que lhe está", "a dar mais trabalho?"],
  sub: "Conte-nos como a sua equipa trabalha hoje. Em 30 minutos, podemos perceber o problema e discutir por onde começar. Se fizer sentido avançar, preparamos uma proposta com o trabalho a fazer, os custos e os prazos.",
  primaryCta: "Marcar uma conversa",
  note: "Conversa gratuita de 30 minutos · Sem compromisso",
  agenda: ["As ferramentas que utiliza", "As etapas da tarefa", "A informação em falta", "O percurso do pedido", "As exceções e aprovações"],
} as const;
