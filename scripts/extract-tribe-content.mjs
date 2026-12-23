/**
 * Builds editable JSON content from captured Tribe HTML (kept outside git).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SSR = "/home/ubuntu/reference/tribe-live/html";
const RENDERED = "/home/ubuntu/reference/tribe-live/rendered-pages";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/tribe/content");

function readPage(rel) {
  const rendered = path.join(RENDERED, rel.replace(/\//g, "__").replace(/\.html$/, "") + ".html");
  const ssr = path.join(SSR, rel);
  if (fs.existsSync(rendered) && fs.statSync(rendered).size > 20000) {
    return fs.readFileSync(rendered, "utf8");
  }
  return fs.readFileSync(ssr, "utf8");
}

function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'");
}

function meta(html, name) {
  const a = html.match(new RegExp(`<meta[^>]+name="${name}"[^>]+content="([^"]*)"`));
  if (a) return decode(a[1]);
  const b = html.match(new RegExp(`<meta[^>]+content="([^"]*)"[^>]+name="${name}"`));
  return b ? decode(b[1]) : "";
}

function titleTag(html) {
  const m = html.match(/<title>([^<]*)<\/title>/);
  return m ? decode(m[1]) : "";
}

function h1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!m) return "";
  const unwrapped = m[1].replace(/<span data-fade-char="true"[^>]*>([\s\S]*?)<\/span>/g, "$1");
  return decode(unwrapped.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
}

function mediaFromUrl(url) {
  if (!url) return "";
  try {
    const u = decodeURIComponent(decodeURIComponent(url));
    const name = (u.split("/").pop()?.split("?")[0] ?? "").trim();
    return name ? `/media/${name}` : "";
  } catch {
    return "";
  }
}

function firstImage(html) {
  const scope = mainHtml(html) || html;
  const matches = [
    ...scope.matchAll(/\/_next\/image\?url=([^&"]+)/g),
    ...scope.matchAll(/https:\/\/qthdn9n49w3jwrid\.public\.blob\.vercel-storage\.com\/([^"'?\s]+)/g),
  ];
  for (const match of matches) {
    const media = mediaFromUrl(match[1]);
    if (!media) continue;
    if (/cert-|logo-|partner-|newsroom-logo|founding-|client-fis|client-koch|client-aaa/.test(media)) continue;
    return media;
  }
  return "";
}

function mainHtml(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  return m ? m[1] : "";
}

function rewriteAssets(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<span data-fade-char="true"[^>]*>([\s\S]*?)<\/span>/g, "$1")
    .replace(/\/_next\/image\?url=([^&"]+)[^"']*/g, (_, enc) => mediaFromUrl(enc))
    .replace(/https:\/\/qthdn9n49w3jwrid\.public\.blob\.vercel-storage\.com\/([^"'?\s]+)/g, (_, p) => mediaFromUrl(p))
    .replace(/src="\/brand\//g, 'src="/brand/')
    .replace(/\?dpl=[^"'\s]+/g, "");
}

function articleBody(html) {
  const main = rewriteAssets(mainHtml(html));
  // drop loading skeletons
  if (main.includes("animate-pulse") && main.length < 4000) return "";
  return main;
}

fs.mkdirSync(OUT, { recursive: true });

const articleSlugs = fs.readdirSync(path.join(SSR, "articles")).filter((f) => f.endsWith(".html"));
const articles = articleSlugs.map((file) => {
  const slug = file.replace(/\.html$/, "");
  const html = readPage(`articles/${file}`);
  return {
    slug,
    href: `/articles/${slug}`,
    title: h1(html) || titleTag(html).split("·")[0].trim(),
    description: meta(html, "description"),
    image: firstImage(html),
    bodyHtml: articleBody(html),
    seoTitle: titleTag(html),
  };
});

const caseSlugs = fs.readdirSync(path.join(SSR, "case-studies")).filter((f) => f.endsWith(".html"));
const cases = caseSlugs.map((file) => {
  const slug = file.replace(/\.html$/, "");
  const html = readPage(`case-studies/${file}`);
  return {
    slug,
    href: `/case-studies/${slug}`,
    title: h1(html),
    description: meta(html, "description"),
    image: firstImage(html),
    bodyHtml: articleBody(html),
    seoTitle: titleTag(html),
  };
});

const careerSlugs = fs.readdirSync(path.join(SSR, "careers")).filter((f) => f.endsWith(".html"));
const careers = careerSlugs.map((file) => {
  const slug = file.replace(/\.html$/, "");
  const html = readPage(`careers/${file}`);
  return {
    slug,
    href: `/careers/${slug}`,
    title: h1(html).trim(),
    description: meta(html, "description"),
    bodyHtml: articleBody(html),
    seoTitle: titleTag(html),
  };
});

function write(name, data) {
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 2) + "\n");
  console.log("wrote", name, Array.isArray(data) ? data.length : "obj");
}

write("articles.json", articles);
write("cases.json", cases);
write("careers.json", careers);

for (const page of ["about-us", "press", "contact", "privacy-policy", "terms-of-service", "newsroom", "case-studies"]) {
  const html = readPage(`${page}.html`);
  write(`${page}.json`, {
    title: h1(html),
    description: meta(html, "description"),
    seoTitle: titleTag(html),
    bodyHtml: rewriteAssets(mainHtml(html)),
  });
}
