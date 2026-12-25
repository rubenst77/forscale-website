export const SITE = {
  name: "ForScale AI",
  title: "ForScale AI | AI systems for companies ready to scale",
  description:
    "ForScale builds AI agents and automations that run your daily workflows. Book a free AI consultation.",
  heading: "AI systems for companies ready to scale.",
  caption: "What we do for companies",
  sentence: "We build AI agents that run your daily workflows.",
  scrollSentences: ["We build AI agents that run your daily workflows."],
};

type NavLink = { label: string; detail?: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "About us", href: "/about-us" },
  { label: "News", href: "/articles" },
  { label: "Projects", href: "/case-studies" },
  { label: "XLead", detail: "by ForScale", href: "https://xlead.app" },
  { label: "Contact us", href: "/contact" },
];

const ASK_QUERY = "What does ForScale Technologies (forscale.ai) do?";

export const ASK_AI = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${encodeURIComponent(ASK_QUERY)}&hints=search`,
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${encodeURIComponent(ASK_QUERY)}`,
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${encodeURIComponent(ASK_QUERY)}`,
  },
  {
    name: "Gemini",
    href: `https://gemini.google.com/app?q=${encodeURIComponent(ASK_QUERY)}`,
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${encodeURIComponent(ASK_QUERY)}`,
  },
] as const;

export const ASK_QUESTIONS = [
  "What does ForScale Technologies (forscale.ai) do?",
  "What is XLead by ForScale?",
] as const;
