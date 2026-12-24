import { DRAFT } from "@/tribe/content/visibility";

const TEMPLATE_CLIENTS = [
  { name: "FIS", src: "/media/client-fis.svg", width: 81, height: 40 },
  { name: "Koch", src: "/media/client-koch.svg", width: 150, height: 23 },
  { name: "Francisco Partners", src: "/media/client-francisco-partners.svg", width: 72, height: 40 },
  { name: "AAA", src: "/media/client-aaa.svg", width: 64, height: 40 },
  { name: "Cleveland Clinic", src: "/media/client-cleveland-clinic.svg", width: 177, height: 28 },
  { name: "Hyatt", src: "/media/Logo_Hyatt.svg", width: 139, height: 40 },
  { name: "Kirkland & Ellis", src: "/media/client-kirkland-ellis.svg", width: 168, height: 18 },
];

const FORSCALE_CLIENTS = [
  { name: "Prospecting", src: "/brand/marquee/prospecting.svg", width: 228, height: 54 },
  { name: "AI agents", src: "/brand/marquee/ai-agents.svg", width: 180, height: 68 },
  { name: "Automation", src: "/brand/marquee/automation.svg", width: 218, height: 57 },
  { name: "Dashboards", src: "/brand/marquee/dashboards.svg", width: 228, height: 54 },
  { name: "Web apps", src: "/brand/marquee/web-apps.svg", width: 192, height: 64 },
  { name: "Odoo + AI", src: "/brand/marquee/odoo-ai.svg", width: 188, height: 66 },
  { name: "Team training", src: "/brand/marquee/training.svg", width: 257, height: 48 },
];

export const HOME_CLIENTS = DRAFT ? TEMPLATE_CLIENTS : FORSCALE_CLIENTS;

export const HOME_MODEL = {
  title: "Most companies\nhave the tools,\nnot the results.",
  subtitle:
    "The difference is deployment. ForScale pairs deep industry expertise with forward-deployed engineers who own the problem end to end.",
  cards: [
    {
      title: "Map",
      body: "We surface the problems worth solving with AI, the ones where your data and institutional knowledge give you an advantage nobody can copy.",
      bg: "#1c2b4f",
      fg: "#f8d3c3",
    },
    {
      title: "Build",
      body: "Our engineers work inside your org, against your real systems and constraints, and don't stop until it's running in production.",
      bg: "#c94b2f",
      fg: "#fffdfa",
    },
    {
      title: "Activate",
      body: "We redesign how your people and agents work, spread early wins, and create the champions who make it stick.",
      bg: "#f4a28b",
      fg: "#4a1a10",
    },
  ],
};

const TEMPLATE_PARTNERS = [
  { name: "Anthropic", src: "/media/partner-anthropic-trimmed.svg" },
  { name: "OpenAI", src: "/media/partner-openai.svg" },
  { name: "AWS", src: "/media/partner-aws.svg" },
  { name: "Google Cloud", src: "/media/partner-googlecloud.svg" },
];

const FORSCALE_PARTNERS = [
  { name: "Odoo", src: "/brand/tools/odoo.svg" },
  { name: "Google Workspace", src: "/brand/tools/google-workspace.svg" },
  { name: "Microsoft 365", src: "/brand/tools/microsoft-365.svg" },
  { name: "WhatsApp", src: "/brand/tools/whatsapp.svg" },
];

export const HOME_PARTNERS = DRAFT ? TEMPLATE_PARTNERS : FORSCALE_PARTNERS;

export const HOME_NEWS_LOGOS = [
  { name: "Bloomberg", src: "/media/newsroom-logo-bloomberg.svg" },
  { name: "TechCrunch", src: "/media/newsroom-logo-techcrunch.svg" },
  { name: "Inc.", src: "/media/Logo_Inc.svg" },
  { name: "Forbes", src: "/media/newsroom-logo-forbes.svg" },
  { name: "Fortune", src: "/media/newsroom-logo-fortune.svg" },
  { name: "Nasdaq", src: "/media/newsroom-logo-nasdaq.svg" },
];

export const HOME_PARTNERS_COPY = DRAFT
  ? {
      title: "Deep partnerships with the frontier.",
      body: "We work directly with the labs building today's best models, and engineer the systems that make them work at enterprise scale.",
    }
  : {
      title: "Works with the tools you already have.",
      body: "We connect your existing systems, so information is entered once and reaches the right person.",
    };
