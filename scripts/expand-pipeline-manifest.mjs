#!/usr/bin/env node
/** Append comparison + alternatives rows for each competitor id in batches/competitor-ids.json */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BLOG = path.join(__dirname, "..", "content", "blog");
const MANIFEST = path.join(BLOG, "_pipeline", "manifest.json");
const BATCH = path.join(BLOG, "_pipeline", "batches", "competitor-ids.json");
const YEAR = "2026";

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const batch = JSON.parse(fs.readFileSync(BATCH, "utf8"));
const existing = new Set(manifest.items.map((i) => i.slug));

let added = 0;
for (const id of batch.priority) {
  const slug = id.replace(/_/g, "-");
  const comp = [slug];
  const rows = [
    {
      slug: `xlead-vs-${slug}`,
      tier: 2,
      type: "comparison",
      cluster: "vs-competitor",
      targetKeyword: `xlead vs ${slug}`,
      competitors: comp,
      status: "planned",
    },
    {
      slug: `best-${slug}-alternatives-${YEAR}`,
      tier: 2,
      type: "alternatives",
      cluster: "alternatives-by-vendor",
      targetKeyword: `best ${slug} alternatives ${YEAR}`,
      competitors: comp,
      status: "planned",
    },
  ];
  for (const row of rows) {
    if (existing.has(row.slug)) continue;
    manifest.items.push(row);
    existing.add(row.slug);
    added++;
  }
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Manifest: ${manifest.items.length} items (+${added} new).`);
