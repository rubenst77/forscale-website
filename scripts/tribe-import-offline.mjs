/**
 * Imports rendered Tribe offline HTML into editable snapshot files + route manifest.
 * Reference crawl lives outside the repo; re-run after refreshing the offline export.
 */
import fs from "node:fs";
import path from "node:path";

const REFERENCE_OFFLINE =
  process.env.TRIBE_OFFLINE_DIR ??
  "/home/ubuntu/reference/tribe-ai-crawl/offline";

const OUT_SNAPSHOTS = path.join(process.cwd(), "src/tribe/snapshots");
const OUT_MANIFEST = path.join(process.cwd(), "src/tribe/routes.manifest.json");
const OUT_CHROME = path.join(process.cwd(), "src/tribe/snapshots/chrome");

function walkHtml(dir, base = dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next" || entry.name === "_vercel") continue;
      walkHtml(full, base, acc);
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

function fileToRoute(filePath) {
  const rel = path.relative(REFERENCE_OFFLINE, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  return "/" + rel.replace(/index\.html$/, "").replace(/\.html$/, "");
}

function extractMain(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (mainMatch) return mainMatch[1].trim();
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return bodyMatch ? bodyMatch[1].trim() : html;
}

function extractHeadMeta(html) {
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
  const description =
    html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1] ??
    html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i)?.[1] ??
    "";
  return { title, description };
}

function rewriteHtml(html) {
  return (
    html
      // offline export paths → app routes
      .replace(/href="([^"]+)\.html"/g, (_, p) => {
        if (p === "index") return 'href="/"';
        if (p.startsWith("http")) return `href="${p}"`;
        const cleaned = p.replace(/^\.\//, "");
        return `href="/${cleaned}"`;
      })
      .replace(/src="([^"]+)\.html"/g, 'src="/$1"')
      // images and assets from mirror
      .replace(/src="\/_next\//g, 'src="/tribe-mirror/_next/')
      .replace(/href="\/_next\//g, 'href="/tribe-mirror/_next/')
      .replace(/srcset="([^"]*)"/g, (_, value) => {
        const next = value.replace(/\/_next\//g, "/tribe-mirror/_next/");
        return `srcset="${next}"`;
      })
      .replace(/src="\/brand\//g, 'src="/brand/')
      .replace(/href="\/brand\//g, 'href="/brand/')
      .replace(/src="\/fonts\//g, 'src="/fonts/')
      .replace(/href="\/fonts\//g, 'href="/fonts/')
      .replace(/url\(\/_next\//g, "url(/tribe-mirror/_next/")
      .replace(/url\(\/brand\//g, "url(/brand/")
      .replace(/url\(\/fonts\//g, "url(/fonts/")
  );
}

if (!fs.existsSync(REFERENCE_OFFLINE)) {
  console.error(`Missing offline dir: ${REFERENCE_OFFLINE}`);
  process.exit(1);
}

fs.mkdirSync(OUT_SNAPSHOTS, { recursive: true });
fs.mkdirSync(OUT_CHROME, { recursive: true });

const indexHtmlPath = path.join(REFERENCE_OFFLINE, "index.html");
if (fs.existsSync(indexHtmlPath)) {
  const indexRaw = fs.readFileSync(indexHtmlPath, "utf8");
  const header = indexRaw.match(/<header[\s\S]*?<\/header>/i)?.[0];
  const footer = indexRaw.match(/<footer[\s\S]*?<\/footer>/i)?.[0];
  const announce = indexRaw.match(
    /<div[^>]*aria-hidden="true"[^>]*class="pointer-events-none fixed[\s\S]*?<\/div>\s*<header/i,
  )?.[0];
  if (header) {
    fs.writeFileSync(
      path.join(OUT_CHROME, "header.html"),
      rewriteHtml(header),
      "utf8",
    );
  }
  if (footer) {
    fs.writeFileSync(
      path.join(OUT_CHROME, "footer.html"),
      rewriteHtml(footer),
      "utf8",
    );
  }
  if (announce) {
    const block = announce.replace(/\s*<header$/i, "");
    fs.writeFileSync(
      path.join(OUT_CHROME, "announce-backdrop.html"),
      rewriteHtml(block),
      "utf8",
    );
  }
}

const files = walkHtml(REFERENCE_OFFLINE);
const manifest = [];

for (const file of files) {
  const route = fileToRoute(file);
  const raw = fs.readFileSync(file, "utf8");
  const meta = extractHeadMeta(raw);
  const main = rewriteHtml(extractMain(raw));
  const slug =
    route === "/"
      ? "index"
      : route.replace(/^\//, "").replace(/\//g, "__");

  const outFile = path.join(OUT_SNAPSHOTS, `${slug}.html`);
  fs.writeFileSync(outFile, main, "utf8");

  manifest.push({
    route,
    snapshot: `src/tribe/snapshots/${slug}.html`,
    title: meta.title,
    description: meta.description,
  });
}

manifest.sort((a, b) => a.route.localeCompare(b.route));
fs.writeFileSync(OUT_MANIFEST, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(`Imported ${manifest.length} pages from ${REFERENCE_OFFLINE}`);