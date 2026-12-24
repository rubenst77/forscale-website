import { DRAFT } from "@/tribe/content/visibility";

export const SITE = {
  name: "ForScale AI",
  title: "ForScale AI | Enterprise AI that ships, scales, and compounds",
  description:
    "ForScale takes enterprise AI from ambition to production. We build AI that ships, scales, and compounds.",
  heading: "AI that ships, scales, and compounds.",
  caption: "ForScale makes AI work in the enterprise.",
  sentence: "We embed. We build. We don't stop until it's in production.",
  scrollSentences: ["We embed. We build. We don't stop until it's in production."],
};

export const NAV_LINKS = DRAFT
  ? [
      { label: "About", href: "/about-us" },
      { label: "Insights", href: "/articles" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Careers", href: "/careers" },
    ]
  : [
      { label: "About", href: "/about-us" },
      { label: "Insights", href: "/articles" },
      { label: "XLead", href: "https://xlead.app" },
    ];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/tribe-ai/" },
  { label: "X (Twitter)", href: "https://x.com/tribe_ai" },
] as const;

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
