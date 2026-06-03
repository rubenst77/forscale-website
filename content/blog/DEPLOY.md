# Publicar o blog (guia simples)

## Os teus 2 projetos na Vercel

| Projeto | Dom?nio | O que ? |
|---------|---------|---------|
| **forscale-website** | `forscale.ai` | Site ForScale + **blog** (`/blog`) |
| **x-lead-hunter-fe** | `xlead.app` (ou `.vercel.app`) | **App XLEAD** (login, produto) |

N?o precisas de criar um 3.? projeto.

## O que j? est? feito

- Blog no repo `forscale-website` (commit "Add XLEAD blog routes...")
- Deploy em **forscale-website** ? testa: **https://forscale.ai/blog**

## O que falta (1 passo no frontend)

Para `https://xlead.app/blog` funcionar, o projeto **x-lead-hunter-fe** reencaminha `/blog` para `forscale.ai`.

O ficheiro `vercel.json` do frontend j? tem esses rewrites. Falta:

1. Commit + push em **xLeadHunter-FE**
2. A Vercel faz redeploy do **x-lead-hunter-fe** sozinha

Depois testa: **https://xlead.app/blog**

## Testar agora (sem xlead.app)

Abre no browser:

- https://forscale.ai/blog
- https://forscale.ai/blog/xlead-vs-apollo

Se isto abrir, o blog est? no ar.

## Autor

R?ben Silva, Programming Manager, ForScale (`content/blog/registry.json`).
