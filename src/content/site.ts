export const technologies = [
  "Odoo",
  "OpenAI",
  "Google",
  "Gmail",
  "Google Calendar",
  "WhatsApp",
] as const;

export const solutions = [
  {
    id: "odoo",
    index: "01",
    title: "AI + Odoo",
    text: "Integrate AI into the processes your team already runs in Odoo — CRM, quotations, documents, follow-ups and reporting — without rebuilding the operation.",
  },
  {
    id: "automation",
    index: "02",
    title: "AI Automation",
    text: "Connect systems, information and repetitive work. Email, calendars, WhatsApp, documents and the website feed one flow instead of living in separate tools.",
  },
  {
    id: "websites",
    index: "03",
    title: "Intelligent Websites",
    text: "Websites that understand visitors, qualify what they need and connect directly to the business — forms, scheduling, CRM, Odoo — not just a brochure.",
  },
] as const;

export const workflowCases = [
  {
    id: "sales",
    label: "Sales",
    steps: ["Customer request", "AI", "Odoo CRM", "Qualification", "Calendar", "Meeting"],
  },
  {
    id: "operations",
    label: "Operations",
    steps: ["Incoming work", "AI", "Odoo", "Classification", "Team", "Done"],
  },
  {
    id: "support",
    label: "Customer support",
    steps: ["Message", "AI", "Odoo context", "Draft reply", "Review", "Response"],
  },
  {
    id: "quotations",
    label: "Quotations",
    steps: ["Request", "AI", "Odoo data", "Draft quote", "Review", "Send"],
  },
  {
    id: "scheduling",
    label: "Scheduling",
    steps: ["Inquiry", "AI", "Availability", "Calendar", "Confirm", "Meeting"],
  },
  {
    id: "documents",
    label: "Documents",
    steps: ["Document in", "AI", "Extract", "Odoo record", "Route", "File"],
  },
  {
    id: "reporting",
    label: "Reporting",
    steps: ["Odoo data", "AI", "Summary", "Exceptions", "Report", "Decision"],
  },
] as const;

export const odooCapabilities = [
  "Intelligent CRM workflows",
  "AI-assisted quotations",
  "Email processing",
  "Automatic data classification",
  "Document processing",
  "Follow-up automation",
  "Reporting",
  "Internal assistants",
  "Integrations with external systems",
] as const;

export const websiteCapabilities = [
  "Understand visitor intent",
  "AI assistants",
  "Intelligent forms",
  "Lead qualification",
  "Quote requests",
  "Appointment scheduling",
  "Multilingual experiences",
  "Odoo and CRM integration",
] as const;

export const processSteps = [
  {
    index: "01",
    title: "Understand",
    text: "We study the current business, workflows and tools.",
  },
  {
    index: "02",
    title: "Identify",
    text: "We find where AI or automation actually creates value.",
  },
  {
    index: "03",
    title: "Build",
    text: "We design and integrate the solution into the systems you already use.",
  },
  {
    index: "04",
    title: "Improve",
    text: "We measure, iterate and scale what works.",
  },
] as const;
