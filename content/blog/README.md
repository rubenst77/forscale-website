# XLEAD blog content

Scaled layout for **100+ posts**. Rendered by `forscale_web` at `/blog`.

## Structure

| Path | Role |
|------|------|
| `registry.json` | Taxonomy + dates + `status` + `relatedSlugs` (routing index) |
| `_data/xlead-product.json` | Canonical XLEAD facts from product code |
| `_competitors/*.json` | Sourced competitor claims + URLs |
| `_pipeline/manifest.json` | Full SEO backlog (including `planned`) |
| `posts/{slug}/article.md` | Body + FAQ (H2 FAQ, H3 questions) |
| `posts/{slug}/meta.json` | SEO title, description, author, CTA |
| `_templates/` | Mass-generation templates |

**JSON-LD:** generated in `forscale_web/src/lib/blog/json-ld.ts` (never commit `schema.jsonld`).

See `STRATEGY.md` for cluster and cadence.

## Commands (`forscale_web/`)

```bash
npm run dev
npm run build
npm run blog:generate comparison lusha
npm run blog:sync-registry
```

## Publish checklist

1. Resolve `[NEEDS SOURCE]` in `article.md` using `_competitors` + official URLs only.
2. Set `status: "ready"` in `registry.json` (and manifest if used).
3. Bump `dateModified`.
4. `npm run build` and deploy `forscale_web`.
5. Submit sitemap (Google + Bing).

## Live posts (ready)

- `/blog/xlead-vs-apollo`
- `/blog/best-apollo-alternatives-2026`
- `/blog/where-do-b2b-databases-get-their-data`
