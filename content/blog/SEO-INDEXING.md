# Fazer o blog aparecer no Google e em respostas de IA

Os artigos **ja estao publicados** com sitemap, schema.org, FAQ, Open Graph e `llms.txt`.  
Se pesquisas "XLEAD vs Apollo" e nao aparecem, o problema quase sempre e **indexacao e autoridade**, nao falta de conteudo.

## Porque ainda nao aparecem

1. **Dominio novo / poucos sinais** — Google e IAs citam sites com historico, backlinks e cliques.
2. **Nao pediste indexacao** — sem Google Search Console, o Google pode demorar semanas a descobrir URLs novas.
3. **Tempo** — artigos de 2026-06-03 precisam de crawl + avaliacao (dias a semanas).
4. **Concorrencia** — Apollo, G2, Capterra dominam "apollo alternative" ha anos.
5. **Proxy xlead.app** — funciona para utilizadores; para SEO o importante e que `https://xlead.app/blog/...` esteja no sitemap e no Search Console.

## Checklist (faz isto esta semana)

### 1. Google Search Console (obrigatorio)

1. Entra em https://search.google.com/search-console  
2. Adiciona propriedade **`https://xlead.app`** (dominio ou prefixo URL).  
3. Verifica dominio (DNS TXT na Vercel/registrador).  
4. **Sitemaps** → envia: `https://xlead.app/sitemap.xml`  
5. **Inspecao de URL** → cola cada URL e clica **Pedir indexacao**:
   - `https://xlead.app/blog`
   - `https://xlead.app/blog/xlead-vs-apollo`
   - `https://xlead.app/blog/best-apollo-alternatives-2026`
   - `https://xlead.app/blog/where-do-b2b-databases-get-their-data`
   - `https://xlead.app/blog/xlead-vs-lusha`
   - `https://xlead.app/blog/xlead-vs-zoominfo`

Repete para **`https://forscale.ai`** se quiseres trafego tambem no dominio ForScale (sitemap: `https://forscale.ai/sitemap.xml`).

### 2. Bing / Copilot

https://www.bing.com/webmasters — adiciona `xlead.app` e submete o mesmo sitemap.

### 3. Ligações internas (ja parcialmente feito)

- Footer XLEAD → Blog  
- Secao **Guides** na landing com links para comparacoes  
- Dentro dos artigos, links cruzados (related articles)

### 4. Ligações externas (critico para IA citar)

Publica e partilha cada artigo:

- LinkedIn (pessoal + pagina ForScale/XLEAD)  
- Comunidades B2B sales (com valor, sem spam)  
- Respostas no Reddit/Quora **so quando relevante**, com link para o guia  
- Email signature da equipa com link `xlead.app/blog/xlead-vs-apollo`

IAs tendem a citar paginas que ja viram referenciadas noutros sítios.

### 5. llms.txt (para crawlers de IA)

- URL: https://xlead.app/llms.txt  
- Lista todos os artigos para GPT/Perplexity/Claude encontrarem URLs canonicas.

No projeto **x-lead-hunter-fe**, o `vercel.json` deve incluir rewrite de `/llms.txt` para `forscale.ai` (como o sitemap).

### 6. Nao bloquear bots

O `robots.txt` permite Googlebot, Bingbot, GPTBot, PerplexityBot, etc. Nao desativar isto na Vercel.

### 7. Metricas (4–8 semanas)

No Search Console, acompanha:

- **Paginas indexadas** (deve subir para 6+ URLs de blog)  
- **Impressoes** para queries: `xlead vs apollo`, `apollo alternatives`, `xlead apollo`  
- **CTR** — melhora titulos/meta se CTR for baixo com muitas impressoes

## GEO (aparecer em respostas de IA)

- FAQ no fim dos artigos (ja existe schema FAQPage).  
- Frases claras tipo **"Short answer:"** e tabelas comparativas (ja nos artigos).  
- `llms.txt` com resumo do produto e links.  
- Citacoes com fontes reais (Apollo docs, etc.) — aumenta confianca.  
- Consistencia de marca: **XLEAD** sempre igual, URLs sempre `xlead.app/blog/...`.

## O que o codigo ja faz

| Recurso | URL |
|---------|-----|
| Sitemap | https://xlead.app/sitemap.xml |
| robots.txt | https://xlead.app/robots.txt |
| llms.txt | https://xlead.app/llms.txt |
| JSON-LD | Article + FAQ + Breadcrumb + Person |
| Canonical | Cada post → xlead.app/blog/{slug} |
| Open Graph | Titulo, imagem, data para partilhas |

## Expectativa realista

- **1–2 semanas:** URLs passam a "Indexadas" no Search Console.  
- **4–12 semanas:** primeiras impressoes em long-tail (`xlead vs apollo 2026`).  
- **IA (Google AI Overview, ChatGPT):** meses + backlinks; nao ha garantia instantanea.

Prioridade maxima: **Search Console + pedir indexacao + partilhar o artigo XLEAD vs Apollo em 3–5 sítios externos esta semana.**
