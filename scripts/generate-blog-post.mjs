#!/usr/bin/env node
/**
 * Scaffold only. Output is always status: draft until you replace template
 * placeholders with competitor-specific prose from _competitors/{id}.json.
 *
 *   node scripts/generate-blog-post.mjs comparison lusha
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG = path.join(__dirname, "..", "content", "blog");
const TEMPLATES = path.join(BLOG, "_templates");
const REGISTRY = path.join(BLOG, "registry.json");
const MIN_WORDS_COMPARISON = 900;
const MIN_SOURCED_FACTS = 4;

const type = process.argv[2];
const competitorId = process.argv[3];
const year = process.argv[4] || "2026";

if (!type || !competitorId) {
  console.error(
    "Usage: node scripts/generate-blog-post.mjs <comparison|alternatives> <competitorId> [year]",
  );
  process.exit(1);
}

const registry = JSON.parse(fs.readFileSync(REGISTRY, "utf8"));
const PRODUCT = JSON.parse(
  fs.readFileSync(path.join(BLOG, "_data", "xlead-product.json"), "utf8"),
);
const author = registry.defaults?.author ?? {
  name: "Rúben Silva",
  role: "Programming Manager, ForScale",
  bio: "Rúben Silva is Programming Manager at ForScale.",
};

const compPath = path.join(BLOG, "_competitors", `${competitorId}.json`);
if (!fs.existsSync(compPath)) {
  console.error(`Missing ${compPath}. Add sourcedFacts before generating.`);
  process.exit(1);
}
const competitor = JSON.parse(fs.readFileSync(compPath, "utf8"));

if ((competitor.sourcedFacts?.length ?? 0) < MIN_SOURCED_FACTS) {
  console.error(
    `Competitor JSON needs at least ${MIN_SOURCED_FACTS} sourcedFacts entries. Found ${competitor.sourcedFacts?.length ?? 0}.`,
  );
  process.exit(1);
}

const slug =
  type === "comparison"
    ? `xlead-vs-${competitor.slug}`
    : `best-${competitor.slug}-alternatives-${year}`;

const postDir = path.join(BLOG, "posts", slug);
if (fs.existsSync(postDir)) {
  console.error(`Post already exists: ${slug}`);
  process.exit(1);
}

const templateFile =
  type === "comparison" ? "comparison.template.md" : "alternatives.template.md";
let body = fs.readFileSync(path.join(TEMPLATES, templateFile), "utf8");

const essential = PRODUCT.plans.find((p) => p.id === "essential");
const professional = PRODUCT.plans.find((p) => p.id === "professional");
const scale = PRODUCT.plans.find((p) => p.id === "scale");

const vars = {
  competitorName: competitor.name,
  competitorSlug: competitor.slug,
  competitorPricingUrl: competitor.officialPricingUrl ?? competitor.officialSiteUrl ?? "",
  year: String(year),
  datePublished: new Date().toISOString().slice(0, 10),
  dateModified: new Date().toISOString().slice(0, 10),
  authorName: author.name,
  authorRole: author.role,
  xleadEssentialPrice: String(essential?.priceEurMonthly ?? 49),
  xleadProfessionalPrice: String(professional?.priceEurMonthly ?? 79),
  xleadScalePrice: String(scale?.priceEurMonthly ?? 119),
  xleadEssentialLeads: String(essential?.monthlyEnrichedLeads ?? 500),
  xleadProfessionalLeads: String(professional?.monthlyEnrichedLeads ?? 1000),
  xleadScaleLeads: String(scale?.monthlyEnrichedLeads ?? 1500),
};

for (const [key, value] of Object.entries(vars)) {
  body = body.replaceAll(`{{${key}}}`, value);
}

const wordCount = body.split(/\s+/).filter(Boolean).length;
const needsSourceCount = (body.match(/\[NEEDS SOURCE/g) || []).length;
const issues = [];
if (needsSourceCount > 0) issues.push(`${needsSourceCount} [NEEDS SOURCE] markers remain`);
if (type === "comparison" && wordCount < MIN_WORDS_COMPARISON) {
  issues.push(`Thin scaffold: ${wordCount} words (write 900+ after generation)`);
}
issues.push("Template output is not publish-ready: add competitor-specific sections from _competitors JSON");

fs.mkdirSync(postDir, { recursive: true });
fs.writeFileSync(path.join(postDir, "article.md"), body);

const title =
  type === "comparison"
    ? `XLEAD vs ${competitor.name}: Which B2B Lead Data Tool Fits Your Team in ${year}?`
    : `Best ${competitor.name} Alternatives in ${year} (Honest Comparison)`;

const meta = {
  slug,
  canonicalUrl: `https://xlead.app/blog/${slug}`,
  seoTitle:
    type === "comparison"
      ? `XLEAD vs ${competitor.name} (${year}): B2B Lead Data Compared`
      : `Best ${competitor.name} Alternatives (${year}): Honest Comparison`,
  metaDescription: `Compare XLEAD and ${competitor.name} on pricing, data sourcing, and exports. Draft: needs editorial review.`,
  primaryKeyword:
    type === "comparison"
      ? `xlead vs ${competitor.slug}`
      : `best ${competitor.slug} alternatives ${year}`,
  secondaryKeywords: [],
  articleType: type === "comparison" ? "comparison" : "alternatives",
  author,
  primaryCta: PRODUCT.cta,
};

fs.writeFileSync(path.join(postDir, "meta.json"), JSON.stringify(meta, null, 2) + "\n");

fs.writeFileSync(
  path.join(postDir, "REVIEW.md"),
  `# Review required: ${slug}\n\nStatus must stay **draft** until resolved.\n\n${issues.map((i) => `- ${i}`).join("\n")}\n\n## Next steps\n\n1. Replace template boilerplate with facts from \`_competitors/${competitorId}.json\` (each with source URL).\n2. Remove all \`[NEEDS SOURCE]\` markers.\n3. Confirm article is not a near-duplicate of xlead-vs-apollo or another comparison.\n4. Set \`status: ready\` in registry.json only after review.\n`,
);

fs.writeFileSync(
  path.join(postDir, "needs-source.md"),
  `# ${slug}\n\nGenerated scaffold. **Do not set ready.** See REVIEW.md.\n`,
);

console.log(`Created posts/${slug}/ (draft scaffold only)`);
console.log(issues.join("\n"));
console.log(
  "Add registry entry with status: draft, then rewrite article.md before setting ready.",
);
