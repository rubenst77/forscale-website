# ForScale AI website

Next.js, TypeScript, and Tailwind. Every push to `main` goes live on https://forscale.ai through Vercel. Other branches get a preview address, which asks search engines not to list it.

## Where things are

| What | Where |
|---|---|
| Texts of the pages, one file per language | `src/content/locales/{en,pt,fr,es}.ts` |
| Projects | `src/content/work/{en,pt,fr,es}.ts`, images in `public/work` |
| Articles | `content/blog/posts/<folder>`: `meta.json` and one `.md` per language, cover in `public/news` |
| Privacy Policy and Terms | `content/legal`, date in `src/content/legal.ts` |
| Addresses of the pages in each language | `src/lib/i18n.ts` |
| Old addresses that redirect | `next.config.ts` |
| Pages | `src/views`, listed in `src/views/routes.tsx` |
| Colours, fonts, and styles | `src/app/globals.css` |
| Images for social networks (1200 x 630) | `public/og/<language>/<page>.jpg` |

## A new article

1. Create `content/blog/posts/<folder>/` with `meta.json` (copy one that exists) and `en.md`, `pt.md`, `fr.md`, `es.md`.
2. In the Markdown, the text before the first `##` is the summary, a line that starts with `>` opens a section, and `## FAQ` with `###` questions closes the article.
3. Links to other pages use the English address, for example `/case-studies/xlead`. The website translates them.
4. Add the cover `public/news/<folder>.webp` (1400 x 934), the small one `<folder>-small.webp` (800 wide), and the four images in `public/og`.

The article then appears by itself in the lists, the sitemap, and `llms.txt`.

## Environment variables in Vercel

| Name | Use |
|---|---|
| `RESEND_API_KEY` | Sends the contact form to admin@forscale.ai. Never write the key in the code. |
| `CONTACT_FROM` | Optional. The sender, by default `ForScale website <website@forscale.ai>`. |
