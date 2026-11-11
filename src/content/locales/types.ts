import type { Locale } from "@/lib/i18n/paths";

export type NavItem = {
  href: string;
  label: string;
  description?: string;
  external?: boolean;
};

export type SiteCopy = {
  locale: Locale;
  htmlLang: "en" | "pt-PT";
  ogLocale: "en_US" | "pt_PT";
  meta: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
    bookTitle: string;
    bookDescription: string;
    organizationDescription: string;
  };
  company: { tagline: string; description: string };
  ui: {
    skip: string;
    logoLabel: string;
    primaryNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    headerCta: string;
    footerCta: string;
    langLabel: string;
    demoNotice: string;
  };
  headerNav: NavItem[];
  footerColumns: { title: string; links: NavItem[] }[];
  hero: {
    lines: string[];
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string;
    preferEmail: string;
  };
  whatWeBuild: {
    eyebrow: string;
    titleLines: string[];
    sub: string;
    items: { id: string; index: string; title: string; text: string }[];
  };
  processDemos: {
    eyebrow: string;
    titleLines: string[];
    sub: string;
    note: string;
    examples: { id: string; title: string; text: string; cta: string }[];
  };
  aiIntegration: {
    eyebrow: string;
    titleLines: string[];
    sub: string;
    consoleLabel: string;
    live: string;
    preparing: string;
    capabilities: string[];
    demo: {
      question: string;
      count: number;
      countLabel: string;
      metric: string;
      metricLabel: string;
      actions: string[];
    }[];
  };
  dataDashboards: {
    eyebrow: string;
    titleLines: string[];
    sub: string;
    panelTitle: string;
    chartLabel: string;
    askLabel: string;
    capabilities: string[];
    metrics: { label: string; value: number; prefix?: string; suffix?: string; format: "compact" | "decimal" | "int" }[];
    revenueByMarket: { country: string; revenue: number }[];
    yoy: string;
    queries: { question: string; highlight: string; insight: string[] }[];
    caption: string;
  };
  automation: {
    eyebrow: string;
    titleLines: string[];
    sub: string;
    integrationsLabel: string;
    flow: { id: string; label: string; title: string; body: string }[];
    integrations: string[];
  };
  websites: {
    eyebrow: string;
    titleLines: string[];
    sub: string;
    url: string;
    intentTitle: string;
    formTitle: string;
    railLabel: string;
    capabilities: string[];
    intentOptions: string[];
    form: { label: string; value: string }[];
    systemLog: string[];
  };
  odoo: {
    eyebrow: string;
    titleLines: string[];
    secondary: string;
    sub: string;
    concept: string[];
    demos: {
      question: string;
      analysis: string;
      result: { headline: string; detail: string };
      action: "executed" | null;
    }[];
  };
  xlead: {
    eyebrow: string;
    titleLines: string[];
    secondary: string;
    sub: string;
    cta: string;
    imageAlt: string;
    steps: { id: string; label: string; title: string; fields: string[] }[];
  };
  working: {
    eyebrow: string;
    titleLines: string[];
    faqTitle: string;
    steps: { title: string; text: string }[];
    questions: { question: string; answer: string }[];
  };
  finalCta: {
    titleLines: string[];
    sub: string;
    primaryCta: string;
    note: string;
    agendaLabel: string;
    agenda: string[];
  };
  book: {
    h1: string;
    intro: string;
    cta: string;
    calendarNote: string;
    emailLead: string;
    emailTail: string;
    beforeTitle: string;
    before: string;
    proposal: string;
    fallback: string;
  };
};
