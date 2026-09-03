// Central copy + demo scripts for the homepage.
// All figures are illustrative examples, never attributed to real clients.

export const hero = {
  lines: ["AI that works", "inside your", "business."],
  lead: "We build intelligent systems that connect your data, automate work and create better digital experiences for your customers and teams.",
  primaryCta: "Book a free consultation",
  secondaryCta: "See what we build",
} as const;

export const whatWeBuild = {
  eyebrow: "What we build",
  titleLines: ["We build around the way", "your business works."],
  sub: "Every company has different systems, data and processes. We connect them and build the technology your operation actually needs.",
  items: [
    { id: "ai", index: "01", title: "AI Integration", text: "AI connected to the software and data you already use." },
    { id: "data", index: "02", title: "Data & Dashboards", text: "Structured data and dashboards built around your business." },
    { id: "automation", index: "03", title: "Automation", text: "Connected systems that run repetitive work automatically." },
    { id: "websites", index: "04", title: "Intelligent Websites", text: "Sites that understand visitors and feed your operation." },
  ],
} as const;

export const aiIntegration = {
  eyebrow: "AI Integration",
  titleLines: ["AI integrated into", "your systems."],
  sub: "We connect AI with the software, data and workflows your company already uses, so your team can ask questions, analyse information and take action faster.",
  capabilities: [
    "Ask questions about company data",
    "Analyse sales, operations or customers",
    "Search internal information",
    "Generate documents and summaries",
    "Create or modify records",
    "Trigger actions in existing systems",
    "Build internal AI assistants",
    "Connect multiple platforms through one AI layer",
  ],
  demo: [
    {
      question: "Which customers have not ordered from us in the last 90 days?",
      count: 124,
      countLabel: "customers found",
      metric: "€318,420",
      metricLabel: "Potential revenue",
      actions: ["View customers", "Create follow-up campaign"],
    },
    {
      question: "Show sales performance by country compared with last year.",
      count: 6,
      countLabel: "markets analysed",
      metric: "+14.8%",
      metricLabel: "Revenue YoY",
      actions: ["Open dashboard", "Export report"],
    },
    {
      question: "Draft a follow-up email for every stalled opportunity.",
      count: 37,
      countLabel: "drafts prepared",
      metric: "12 min",
      metricLabel: "Saved per rep, daily",
      actions: ["Review drafts", "Schedule send"],
    },
  ],
} as const;

export const dataDashboards = {
  eyebrow: "Data & Dashboards",
  titleLines: ["Turn your business data", "into something useful."],
  sub: "We structure your data, connect different sources and build dashboards around the information that matters to your business.",
  capabilities: [
    "Custom databases",
    "Data consolidation",
    "Live dashboards",
    "Sales analytics",
    "Finance reporting",
    "Custom KPIs",
    "AI analysis over company data",
  ],
  metrics: [
    { label: "Revenue", value: 2480000, prefix: "€", format: "compact" as const },
    { label: "Gross Margin", value: 34.7, suffix: "%", format: "decimal" as const },
    { label: "Open Opportunities", value: 680000, prefix: "€", format: "compact" as const },
    { label: "Orders This Month", value: 418, format: "int" as const },
  ],
  revenueByMarket: [
    { country: "Portugal", revenue: 840000 },
    { country: "Spain", revenue: 610000 },
    { country: "France", revenue: 470000 },
    { country: "Germany", revenue: 290000 },
  ],
  yoy: "+14.8% YoY",
  queries: [
    {
      question: "Why did Spain decline in August?",
      highlight: "Spain",
      insight: [
        "Spain revenue fell 11.4%.",
        "Customer A ordered €48K less",
        "Product line B declined 17%",
        "Madrid region declined 21%",
        "Average order value fell from €3,420 to €2,980",
      ],
    },
    {
      question: "Which market is growing fastest?",
      highlight: "Portugal",
      insight: [
        "Portugal grew 18.7% year over year.",
        "New customers up 24%",
        "Repeat orders up 12%",
        "North region led with +31%",
      ],
    },
  ],
  caption: "Example business dashboard",
} as const;

export const automation = {
  eyebrow: "Automation",
  titleLines: ["Automate the work", "between your systems."],
  sub: "We connect software, people and information so repetitive processes happen automatically.",
  flow: [
    { id: "inbox", label: "Inbox", title: "New request", body: "\u201cWe need a quote for 12 units\u201d" },
    { id: "ai", label: "AI", title: "Request classified", body: "Product: Model X · Quantity: 12 · Priority: High" },
    { id: "crm", label: "CRM", title: "Opportunity created", body: "Linked to existing customer account" },
    { id: "sales", label: "Sales", title: "Quotation draft ready", body: "Assigned to the sales team" },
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
    "Databases",
    "Internal software",
  ],
} as const;

export const websites = {
  eyebrow: "Intelligent Websites",
  titleLines: ["Websites connected", "to your business."],
  sub: "We build websites that do more than display information. They understand visitors, capture data and connect directly with the systems behind your company.",
  capabilities: [
    "AI assistants",
    "Intelligent forms",
    "Personalised journeys",
    "Quote requests",
    "Booking",
    "Customer areas",
    "Product configurators",
    "Multilingual interfaces",
    "Lead qualification",
    "CRM integration",
  ],
  intentOptions: ["Get a quotation", "Book a consultation", "Technical support", "Find the right solution"],
  form: [
    { label: "Company size", value: "50\u2013200 employees" },
    { label: "Industry", value: "Manufacturing" },
    { label: "Requirement", value: "Custom quote" },
    { label: "Budget", value: "€25K\u2013€50K" },
    { label: "Timeline", value: "This quarter" },
  ],
  systemLog: ["Lead qualified", "CRM record created", "Sales team notified", "Meeting available"],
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
      result: { headline: "€482,410 total sales", detail: "\u2191 12.8% vs previous period · Best month: June \u2014 €96,420" },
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
  titleLines: ["What could AI improve", "in your business?"],
  sub: "Book a free consultation. Show us how your company currently works and we will discuss where AI, automation, better data or connected systems could make a real difference.",
  primaryCta: "Book a free consultation",
  note: "30-minute meeting · No commitment",
  agenda: ["Your current systems", "Your workflows", "Your data", "Your website", "Your automation opportunities"],
} as const;

type FaqItem = {
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
};

export const faq: {
  eyebrow: string;
  titleLines: readonly string[];
  items: FaqItem[];
} = {
  eyebrow: "FAQ",
  titleLines: ["Straight answers", "before we talk."],
  items: [
    {
      question: "What does ForScale build?",
      answer:
        "ForScale builds AI systems that work inside your business: Odoo integration, workflow automation, data dashboards and intelligent websites for SMEs. Practical systems, not generic consulting.",
      href: "/#solutions",
      linkLabel: "See what we build",
    },
    {
      question: "Do you only work with Odoo?",
      answer:
        "No. Odoo is a strong fit when you already use it, but we connect AI to the ERP, CRM, email and internal tools you already have.",
      href: "/#odoo",
      linkLabel: "Odoo + AI",
    },
    {
      question: "What is XLEAD?",
      answer:
        "XLEAD is ForScale's B2B prospecting platform. It helps teams find companies, identify decision-makers and build structured sales pipelines.",
      href: "https://xlead.app",
      linkLabel: "Explore XLEAD",
    },
    {
      question: "Who is ForScale for?",
      answer:
        "SMEs that want AI in their operations, not a strategy deck. If you have real systems, data and workflows, we can make them work together.",
    },
    {
      question: "How does a consultation work?",
      answer:
        "A 30-minute meeting with no commitment. We look at your current systems, workflows, data and website, then discuss where AI, automation or better data would actually help.",
      href: "/book",
      linkLabel: "Book a free consultation",
    },
  ],
} as const;
