# XLEAD blog scale strategy (100+ posts)

## Folder map (do not flatten)

```
content/blog/
  registry.json              # LIVE index: only posts you intend to route (draft|ready)
  _data/xlead-product.json   # Single source for XLEAD pricing/features (sync from code)
  _competitors/{id}.json     # Sourced competitor facts (1 file per vendor)
  _pipeline/manifest.json    # Full backlog + tier + cluster + status planned|ready
  _templates/                # comparison + alternatives markdown templates
  posts/{slug}/              # article.md + meta.json (NO schema.jsonld)
```

`forscale_web` generates JSON-LD at render time. Production serves only `status: "ready"` with `posts/{slug}/article.md`.

## Cluster strategy (internal linking)

| Cluster ID | Purpose | Target posts |
|------------|---------|----------------|
| `apollo-competitive` | Highest intent vs Apollo | 8–12 |
| `vs-competitor` | `xlead vs {vendor}` long tail | 25–35 |
| `alternatives-by-vendor` | `best {vendor} alternatives` | 20–25 |
| `category-tools` | Best {category} 2026 | 15–20 |
| `how-to-outbound` | How-to + deliverability | 15–20 |
| `data-transparency` | Sourcing trust / GEO | 5–8 |
| `use-case` | Industry / region playbooks | 10–15 |

Every post: `relatedSlugs` (2–3) in same or adjacent cluster. Cluster hub: `/blog/cluster/{id}`.

## Production cadence (aggressive but safe)

**Do not bulk-publish the manifest.** It is a backlog only. Ship **5–30 posts per week** that pass review.

1. **Per competitor:** Complete `_competitors/{id}.json` (4+ `sourcedFacts` with URLs) first.
2. **Optional scaffold:** `npm run blog:generate` creates a **draft** skeleton + `REVIEW.md`. Never set `ready` on template output.
3. **Required:** Rewrite `article.md` with competitor-specific substance (sourcing, pricing motion, strengths). Compare to existing comparisons; if too similar, keep `draft`.
4. **Publish:** `status: ready` in `registry.json` + `dateModified` + `npm run build`.
5. **Quarterly:** Re-check competitor pricing URLs.

Hand-written comparisons (Lusha, ZoomInfo) are the quality bar. Template-only posts stay `draft`.

## Commands (from `forscale_web/`)

```bash
npm run blog:generate comparison lusha
npm run blog:generate alternatives zoominfo
npm run blog:sync-registry
npm run dev    # preview drafts at /blog
npm run build  # only `ready` posts in production
```

## Scaling to 100+

1. Add `_competitors/{id}.json` for each vendor (copy `apollo.json` shape).
2. Append rows to `_pipeline/manifest.json` (or run batch generator later).
3. Run `blog:generate` in batches of 5–10; human review sourcing before `ready`.
4. Never hand-edit JSON-LD. Never claim XLEAD database size vs incumbents.

## Manifest count

`_pipeline/manifest.json` holds the canonical backlog. Expand with duplicate patterns:

- `xlead-vs-{competitor}` for every JSON in `_competitors/`
- `best-{competitor}-alternatives-2026`
- Category and how-to slugs from Tier 2–4 in `.cursor/rules/xlead-content-engine.md`

Target: **100+ manifest rows** in `_pipeline/manifest.json` (run `npm run blog:expand-manifest` to append comparison + alternatives pairs from `_pipeline/batches/competitor-ids.json`). Ship **ready** in priority order (Apollo cluster first).
