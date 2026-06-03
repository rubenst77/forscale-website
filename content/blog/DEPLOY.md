# Publicar o blog (guia para Rúben)

O blog **não vai no deploy do frontend Vite nem no backend Cloud Run**. É uma **terceira app** na pasta `forscale_web` (Next.js), igual a um site à parte, mas os artigos vivem em `content/blog/`.

## O que já tens

| Parte | Pasta | Onde fazes deploy hoje |
|--------|--------|-------------------------|
| Frontend XLEAD | `frontend/...` | Vercel ? `xlead.app` |
| Backend | `backend/...` | Google Cloud Run (`deploy.yml`) |
| **Blog + site ForScale** | `forscale_web` | **Ainda por configurar** |

## Opção recomendada: 2 projetos na Vercel

### Passo 1 ? Novo projeto só para o blog

1. Entra em [vercel.com](https://vercel.com) ? **Add New Project**.
2. Importa o mesmo repositório Git que usas para o front.
3. Em **Root Directory**, escolhe: `forscale_web` (não a pasta do frontend).
4. Framework: **Next.js** (deteta sozinho).
5. Clica **Deploy**.

Ficas com um URL tipo: `forscale-web-xxxxx.vercel.app`

Testa:

- `https://forscale-web-xxxxx.vercel.app/blog`
- `https://forscale-web-xxxxx.vercel.app/blog/xlead-vs-apollo`

### Passo 2 ? Mostrar o blog em `xlead.app/blog`

O teu frontend já está em `xlead.app`. Para o blog aparecer no **mesmo domínio**, edita o `vercel.json` do **frontend**:

Ficheiro: `frontend/XLeadHunter-FRONT-main/XLeadHunter-FRONT-main/vercel.json`

Substitui pelo exemplo em `content/blog/vercel-rewrites-example.json` (na raiz do exemplo) e troca `SUBSTITUI_PELO_URL_DO_PASSO_1` pelo URL real do projeto `forscale_web` (sem barra no fim).

Exemplo:

```json
{
  "rewrites": [
    {
      "source": "/blog",
      "destination": "https://forscale-web-xxxxx.vercel.app/blog"
    },
    {
      "source": "/blog/:path*",
      "destination": "https://forscale-web-xxxxx.vercel.app/blog/:path*"
    },
    {
      "source": "/sitemap.xml",
      "destination": "https://forscale-web-xxxxx.vercel.app/sitemap.xml"
    },
    {
      "source": "/robots.txt",
      "destination": "https://forscale-web-xxxxx.vercel.app/robots.txt"
    },
    {
      "source": "/((?!api/).*)",
      "destination": "/index.html"
    }
  ]
}
```

Faz **deploy do frontend** outra vez (como sempre). Depois:

- `https://xlead.app/blog` ? blog
- `https://xlead.app/app` ? app (inalterado)

### Passo 3 ? Google e IA (ChatGPT usa Bing)

1. [Google Search Console](https://search.google.com/search-console) ? propriedade `xlead.app` ? Sitemaps ? `https://xlead.app/sitemap.xml`
2. [Bing Webmaster Tools](https://www.bing.com/webmasters) ? mesmo sitemap

## Quando publicas um artigo novo

1. Escreve em `content/blog/posts/{slug}/article.md`
2. Em `content/blog/registry.json`, mete `"status": "ready"` nesse slug e atualiza `dateModified`
3. **Deploy do projeto `forscale_web` na Vercel** (automático se ligaste Git)
4. Se usas rewrites no front, só precisas redeploy do `forscale_web`; o front não muda

## Testar em local (opcional)

```bash
cd forscale_web
npm run dev
```

Abre `http://localhost:3000/blog`

## Autor nos artigos

Configurado: **Rúben Silva**, Programming Manager, ForScale (`registry.json` ? `defaults.author`).
