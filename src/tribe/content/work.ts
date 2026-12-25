/** The projects on "Our work". The first one is the wide card at the top. */
export type WorkImage = {
  kind: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** A real task shown with invented data: what goes in, what comes out. */
export type WorkExample = {
  kind: "example";
  caption: string;
  input: { label: string; lines: string[] };
  output: { label: string; rows: [string, string][] };
};

export type WorkSection = { title: string; body: string; figure?: WorkImage | WorkExample };

export type WorkProject = {
  slug: string;
  href: string;
  client: string;
  logo: { src: string; width: number; height: number };
  title: string;
  card: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  metrics: { value: string; text: string }[];
  statement: string;
  facts: [string, string][];
  link: { label: string; href: string } | null;
  sections: WorkSection[];
};

const FAS_LOGO = { src: "/work/logo-fas-tech.svg", width: 204, height: 60 };
const XLEAD_LOGO = { src: "/work/logo-xlead.svg", width: 389, height: 132 };

export const WORK_LISTING = {
  title: "Our work",
  heading: "Things we have built, and what they do now.",
  seoTitle: "Our work | ForScale AI",
  description:
    "Projects by ForScale: the XLead app, and the websites, marketing automation, and AI agents we built for FAS-Technology.",
};

export const WORK: WorkProject[] = [
  {
    slug: "xlead",
    href: "/case-studies/xlead",
    client: "XLead by ForScale",
    logo: XLEAD_LOGO,
    title: "XLead, our app for finding customers anywhere in the world",
    card: "XLead has helped dozens of companies around the world automate their marketing. You describe who you want to reach. The app finds the companies, the people who decide, and how to contact them.",
    intro:
      "We built XLead because finding new customers was still manual work: searching, copying, and guessing email addresses. It has already helped dozens of companies around the world automate that part of their marketing.",
    seoTitle: "XLead, a B2B prospecting app built by ForScale",
    seoDescription:
      "How we built XLead, the app that finds companies, decision-makers, and contact details in 180 countries, and writes the first message with AI.",
    metrics: [
      { value: "250M+", text: "companies to search, by country, city, industry, or keyword." },
      { value: "180", text: "countries covered, from one search box." },
      { value: "6", text: "ways to reach a contact, from email and phone to WhatsApp and LinkedIn." },
    ],
    statement: "Describe the customer you want. XLead finds the company, the person who decides, and how to reach them.",
    facts: [
      ["Product", "XLead, designed, built, and run by ForScale"],
      ["Used for", "Finding customers, suppliers, and distributors"],
      ["What it automates", "Company search, contact details, first messages, follow-up"],
      ["Works with", "Gmail, Outlook, WhatsApp, Excel, Odoo"],
    ],
    link: { label: "Visit xlead.app", href: "https://xlead.app" },
    sections: [
      {
        title: "What finding customers used to look like",
        body: `Open a directory. Copy a company name. Look for its website. Search LinkedIn for the right person, guess an email address, and paste it all into a spreadsheet. Then do it again two hundred times.

Most small sales teams still work this way, or they pay for several tools that each do one part of it. We wanted one place that does the whole job.`,
      },
      {
        title: "From one sentence to a list of companies",
        body: `In XLead, you write who you want to reach, for example "elevator maintenance companies in Berlin". The app searches more than 250 million companies and builds the campaign.

You can also start from your own business. Paste your website, and XLead reads what you sell and suggests several campaigns, each with companies that are likely to buy it.`,
      },
      {
        title: "The person behind the company",
        body: `A company name doesn't answer emails. For each result, XLead looks for the people who decide, such as owners, directors, and buyers. It adds their verified email, phone, WhatsApp, and social profiles when they are available.`,
        figure: {
          kind: "image",
          src: "/work/xlead-campaign.webp",
          width: 1208,
          height: 956,
          alt: "A campaign in XLead: four companies with the name, role, email, and phone of the person to contact.",
          caption: "A campaign in XLead, with sample data.",
        },
      },
      {
        title: "Messages ready to send",
        body: `AI writes a first message for each contact, by email or WhatsApp, in the language you choose. You read it, change what you want, and send it from the same place.

Every contact and follow-up stays in the built-in CRM. The whole list can also go to Excel, CSV, or Odoo with one click.`,
      },
      {
        title: "What companies do with it",
        body: `- **Enter a new country** with a list of real companies and the right person in each one.
- **Give the sales team new leads** every week, without buying lists.
- **Find suppliers and distributors** with the same search.
- **Replace several tools** with one place for search, contacts, and messages.

We use it for our clients too. At FAS-Technology, XLead feeds the [marketing automation we built](/case-studies/fas-technology-marketing-automation).`,
      },
      {
        title: "What building it taught us",
        body: `XLead is a complete product. We designed the interface, built the search and the AI behind it, connected the payments, and we keep it running every day for companies in different countries.

The same team works on our clients' projects. When we build a tool for your company, we already know what happens after launch, because we live with it ourselves.`,
      },
    ],
  },
  {
    slug: "fas-technology-website",
    href: "/case-studies/fas-technology-website",
    client: "FAS-Technology",
    logo: FAS_LOGO,
    title: "A website that works like a sales engineer",
    card: "FAS-Technology makes lifting and access equipment for elevator shafts and facades. We built its new websites from zero, so every visitor can find the right machine and ask for it in one visit.",
    intro:
      "FAS-Technology makes the hoists, platforms, and safety devices that installers use inside elevator shafts and on building facades. We designed and built its new websites, from the first page to the last form.",
    seoTitle: "FAS-Technology: a website that works like a sales engineer",
    seoDescription:
      "How we designed and built the new websites of FAS-Technology, a manufacturer of traction hoists and access equipment for elevator shafts and facades.",
    metrics: [
      { value: "2", text: "websites: one for the US market, one for the full range." },
      { value: "4", text: "areas of work, each with its own products, methods, and documents." },
      { value: "73", text: "products and accessories in one catalog." },
    ],
    statement: "A buyer can find the right hoist, compare the models, get the datasheet, and ask for a quote in one visit.",
    facts: [
      ["Client", "FAS-Technology, Luxembourg"],
      ["Industry", "Lifting and access equipment"],
      ["What we did", "Structure, design, texts, development, SEO, forms, and booking"],
      ["Online now", "The US website. The main website is being prepared for launch."],
    ],
    link: { label: "Visit fas-tech.us", href: "https://www.fas-tech.us/" },
    sections: [
      {
        title: "Buyers arrive with a job to do",
        body: `An elevator installer has a shaft, a load, a power supply, and a deadline. The question is which machine will do the job. Most industrial websites answer with a product catalog and leave the visitor to work out the rest.

We started from the job. On the new website, every product can be reached from the place where it is used: elevator installation, facade access, suspended access, or material lifting. Each page shows the working methods, the equipment for each one, and the documents that go with it.`,
        figure: {
          kind: "image",
          src: "/work/fas-website.webp",
          width: 1800,
          height: 1092,
          alt: "The elevator installation page of the new FAS-Technology website.",
          caption: "The elevator installation page on the new main website.",
        },
      },
      {
        title: "One machine, explained until it is clear",
        body: `A hoist is hard to understand from one photo. On the US website, visitors turn the UNILIFT around with the mouse, compare the three models side by side, and scroll through the machine to see what each part does.

The specifications come from the official datasheet, in the units American buyers use.`,
        figure: {
          kind: "image",
          src: "/work/fas-us-product.webp",
          width: 1800,
          height: 1092,
          alt: "The product section of fas-tech.us, with a hoist that can be rotated with the mouse.",
          caption: "On fas-tech.us, visitors can rotate the hoist and see it from every side.",
        },
      },
      {
        title: "Every page leads somewhere",
        body: `A good industrial website also has to bring in work. Each page gives the visitor a clear next step:

- **Ask for a quote**, with the model already chosen in the form.
- **Get the datasheet** by email.
- **Book a meeting** with the sales team, directly in the calendar.
- **Become a distributor**, starting from a map of the open territories in the US.

The sales team receives requests with the details already in them, so the first reply can be a useful one.`,
      },
      {
        title: "Built to be found, and easy to keep up to date",
        body: `Each product and each use has its own page, written with the words buyers type into Google. The US website also has structured data, so search engines and AI assistants can read its models, questions, and answers correctly.

The FAS-Technology team can change texts and specifications in a simple editor, without touching the code.`,
      },
      {
        title: "What changed",
        body: `The website now does the first part of a sales engineer's job. It asks what the work is, shows what fits, and passes the request to the team. It is also the starting point for the [marketing automation](/case-studies/fas-technology-marketing-automation) and the [AI agents](/case-studies/fas-technology-ai-agents) we built for the same company.`,
      },
    ],
  },
  {
    slug: "fas-technology-marketing-automation",
    href: "/case-studies/fas-technology-marketing-automation",
    client: "FAS-Technology",
    logo: FAS_LOGO,
    title: "From scattered contacts to campaigns in six languages",
    card: "FAS-Technology sells to elevator companies in many countries. We connected XLead, GPT, Odoo, and its email tools, so finding companies, cleaning the data, and writing to each market is one flow.",
    intro:
      "FAS-Technology sells to elevator companies in many countries. Its contacts lived in different places, and every campaign started with a long clean-up by hand. We turned that into one flow, from finding a company to writing to the right person in their language.",
    seoTitle: "Marketing automation with GPT, Odoo, and XLead at FAS-Technology",
    seoDescription:
      "How we connected XLead, GPT, Odoo, GMass, and Mailchimp to automate prospecting, data cleaning, and email campaigns in six languages for FAS-Technology.",
    metrics: [
      { value: "4,000+", text: "contacts checked and ready for campaigns." },
      { value: "6", text: "languages, so each contact is written to in the right one." },
      { value: "1", text: "customer database, shared by sales and marketing." },
    ],
    statement: "The list, the language, and the greeting are ready before anyone writes the first sentence.",
    facts: [
      ["Client", "FAS-Technology, Luxembourg"],
      ["Industry", "Lifting and access equipment"],
      ["What we automated", "Prospecting, data cleaning, segmentation, campaigns, and follow-up by country"],
      ["Tools", "XLead, GPT, Odoo, GMass, Mailchimp"],
    ],
    link: null,
    sections: [
      {
        title: "Where the time was going",
        body: `From the outside, a campaign looks simple: write an email and press send. The work is in everything before that.

Contacts sat in Odoo, in Mailchimp, and in spreadsheets. The same company could appear three times. Some emails no longer existed, some records had no name, and nothing said which language to use.`,
      },
      {
        title: "Finding the right companies",
        body: `We use [XLead](/case-studies/xlead), our own app, to search for elevator installers, maintenance companies, and manufacturers by country and city. For each company, it finds the people who decide, with their email, phone, and LinkedIn profile.

The results go to Odoo with tags for the country and the type of company, so the sales team sees new contacts next to existing customers.`,
      },
      {
        title: "Letting GPT clean the data",
        body: `Then the automations take over. GPT reads each record and does the patient work nobody has time for:

- It merges duplicates and corrects broken addresses.
- It removes competitors, suppliers, and companies outside the market.
- It works out the country and language of each contact.
- It prepares a natural greeting, even when there is only a company name.

Each address is then verified, so campaigns reach real inboxes and protect the reputation of the company's domain.`,
        figure: {
          kind: "example",
          caption: "Example with invented data.",
          input: {
            label: "Before",
            lines: ["KELLER, anna", "a.keller@beispiel-aufzuege,de", "Beispiel Aufzuge / BEISPIEL GMBH", "Country: empty", "Also in list 2 and list 5"],
          },
          output: {
            label: "After",
            rows: [
              ["Contact", "Anna Keller"],
              ["Company", "Beispiel Aufzüge GmbH"],
              ["Email", "a.keller@beispiel-aufzuege.de, verified"],
              ["Country and language", "Germany, German"],
              ["Greeting", "Guten Tag Frau Keller,"],
            ],
          },
        },
      },
      {
        title: "Sending, one market at a time",
        body: `Campaigns go out in English, Spanish, French, German, Italian, and Portuguese. Mailchimp sends the large ones. For personal outreach, the team writes from Gmail with GMass.

We connected this to Odoo, where each country shows its status: done, in progress, or still to do. Anyone in the team can see which markets have been contacted and which one comes next.`,
      },
      {
        title: "What changed",
        body: `Preparing a campaign used to mean collecting lists. Now the team starts with the message: what to say, to which market, and when.

The clean database also serves the sales team every day, because it is the same one that feeds the [AI agents](/case-studies/fas-technology-ai-agents) we built for sales and shipping.`,
      },
    ],
  },
  {
    slug: "fas-technology-ai-agents",
    href: "/case-studies/fas-technology-ai-agents",
    client: "FAS-Technology",
    logo: FAS_LOGO,
    title: "The call report that writes itself",
    card: "At FAS-Technology, AI agents take care of the paperwork around sales and shipping. A salesperson describes a call in a few words, and the report, the follow-up, and the next date are filled in.",
    intro:
      "Good salespeople want to be on the next call, not filling in a form about the last one. For FAS-Technology, we built two apps inside Odoo where AI agents take care of the paperwork: one for sales, one for shipping.",
    seoTitle: "AI agents in Odoo for sales and shipping at FAS-Technology",
    seoDescription:
      "How we built two Odoo apps with AI agents for FAS-Technology: call reports written in seconds, a daily list of priorities, and shipping documents read automatically.",
    metrics: [
      { value: "10 sec", text: "for AI to turn a few words into a complete call report." },
      { value: "1,800", text: "past calls brought into one place and linked to each customer." },
      { value: "2", text: "custom apps inside Odoo, for sales and for shipping." },
    ],
    statement: "The team says what happened. The agents write it down, file it, and remember the next step.",
    facts: [
      ["Client", "FAS-Technology, Luxembourg"],
      ["Industry", "Lifting and access equipment"],
      ["What we automated", "Call reports, follow-ups, country briefings, packing lists, and shipment tracking"],
      ["Tools", "Odoo, GPT, and custom apps by ForScale"],
    ],
    link: null,
    sections: [
      {
        title: "Paperwork was taking time from customers",
        body: `After each call, there was a report to write, a customer to find, a task to create, and a date to remember. On the shipping side, someone copied data from documents into packing lists and checked tracking pages one by one.

None of it was difficult. All of it took time away from customers, and when the day was full, it didn't get done.`,
      },
      {
        title: "A few words after the call",
        body: `In the sales app, the salesperson describes the call in plain words. The agent finds the customer, writes the report, fills in the missing details, and puts the next step on the right quotation. It takes about ten seconds. The person reads it, corrects it if needed, and saves.`,
        figure: {
          kind: "example",
          caption: "Example with invented data.",
          input: {
            label: "What the salesperson writes",
            lines: ["Spoke with Daniel at Northline Elevators. Wants two hoists for March, waiting for our price. Call him Tuesday."],
          },
          output: {
            label: "What the agent files",
            rows: [
              ["Customer", "Northline Elevators, Daniel Moore"],
              ["Type", "Phone call, sales"],
              ["Summary", "Needs two hoists, delivery in March"],
              ["Next step", "Send the quotation, then call"],
              ["Reminder", "Tuesday, on the quotation"],
            ],
          },
        },
      },
      {
        title: "Each morning starts with a list",
        body: `Every salesperson has a page called My day. It shows the quotations waiting for an answer, the customers who have gone quiet, and the follow-ups due today, with the most important ones first.

Before a call to another country, the agent prepares a short briefing: what was sold there, what is open, and who was contacted last.`,
      },
      {
        title: "Shipping documents that fill themselves in",
        body: `The second app reads shipping documents and takes out the data that matters, including the dates. It prepares the packing list, follows each shipment, and shows on a live map what is still on its way. When the goods arrive, they leave the map.`,
      },
      {
        title: "People decide",
        body: `The agents prepare the work and the team approves it. Every report, date, and list can be corrected before it is saved. Everything stays in Odoo, the system the company already uses, so there is no new tool to log in to and no data to copy.`,
      },
      {
        title: "What changed",
        body: `Calls, quotations, and orders are now connected, so the company can see which activity leads to sales. Nobody has to remember the next step, because the system does.

This is what we mean by AI agents: small, reliable helpers inside the tools a team already knows, each one with a clear task.`,
      },
    ],
  },
];

export function getProject(slug: string) {
  return WORK.find((project) => project.slug === slug);
}
