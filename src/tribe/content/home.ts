import { BOOKING_NOTE } from "@/tribe/content/booking";
import { VISIBILITY } from "@/tribe/content/visibility";

export const HOME_CLIENTS = [
  { name: "AI agents", src: "/brand/marquee/ai-agents.svg", width: 180, height: 68 },
  { name: "Automation", src: "/brand/marquee/automation.svg", width: 218, height: 57 },
  { name: "Marketing", src: "/brand/marquee/marketing.svg", width: 192, height: 64 },
  { name: "Integrations", src: "/brand/marquee/integrations.svg", width: 228, height: 54 },
  { name: "Dashboards", src: "/brand/marquee/dashboards.svg", width: 228, height: 54 },
  { name: "Web apps", src: "/brand/marquee/web-apps.svg", width: 192, height: 64 },
  { name: "Odoo + AI", src: "/brand/marquee/odoo-ai.svg", width: 188, height: 66 },
  { name: "Team training", src: "/brand/marquee/training.svg", width: 257, height: 48 },
];

type ModelCard = {
  title: string;
  body: string;
  bg: string;
  fg: string;
  link?: { label: string; href: string };
};

export const HOME_MODEL: { title: string; subtitle: string; cards: ModelCard[] } = {
  title: "Your team is\nbusy with work\nAI can do.",
  subtitle:
    "Every hour spent on manual processes is an hour not spent growing. We build the systems that take routine work off your team.",
  cards: [
    {
      title: "Scale your marketing with AI",
      body: "We integrate AI directly into your marketing workflows to find your next customers, build tailored campaigns, and automate follow-ups, turning manual outreach into a predictable growth engine.",
      bg: "#1c2b4f",
      fg: "#f8d3c3",
      link: { label: "Meet XLead", href: "https://xlead.app" },
    },
    {
      title: "Automate your operations",
      body: "We build AI agents tailored to your company, able to automate almost any repetitive task in any department.",
      bg: "#c94b2f",
      fg: "#fffdfa",
    },
    {
      title: "Build your digital tools",
      body: "We build websites, portals, and internal apps, and integrate them with the software your company runs on.",
      bg: "#f4a28b",
      fg: "#4a1a10",
    },
  ],
};

export const HOME_PARTNERS = [
  { name: "OpenAI", src: "/media/partner-openai.svg" },
  { name: "Claude", src: "/brand/tools/claude.svg" },
  { name: "Google", src: "/brand/tools/google.svg" },
  { name: "Odoo", src: "/brand/tools/odoo-logo.svg" },
];

export const HOME_PARTNERS_COPY = {
  title: "Leading AI, connected to your tools.",
  body: "We bring the best AI models into the systems you already use. You keep your tools, and they start doing more of the work.",
};

export const HOME_CONSULTATION = {
  eyebrow: "Free AI consultation",
  title: "Show us how you work. We'll show you what AI can do.",
  body: "Walk us through your company and its processes. We'll tell you what can be automated, how we would do it, and where to start.",
  note: BOOKING_NOTE,
  steps: [
    {
      title: "We review your processes",
      body: "In the free consultation, we look at how your company works and where AI fits.",
    },
    {
      title: "We implement the solution",
      body: "We build the agents and automations, and connect them to your systems.",
    },
    {
      title: "We train your team",
      body: "Your people learn to work with the new tools, using real examples from your company.",
    },
  ],
};

export const HOME_LINKS = [
  {
    title: "Our work",
    body: "Websites, platforms, and automations we have built.",
    href: "/case-studies",
    visible: VISIBILITY.caseStudies,
  },
  {
    title: "News and ideas",
    body: "Guides and comparisons from our team.",
    href: "/articles",
    visible: true,
  },
];
