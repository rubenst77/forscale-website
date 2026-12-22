# Homepage

Página inicial portuguesa (`src/components/pt/home/`). A versão inglesa, o blog, a marcação e as páginas de serviço mantêm a sua estrutura.

## Sequência

1. Hero com fotografia de reunião e um cartão de processo ilustrativo.
2. Três áreas de trabalho, com ligação a cada capítulo.
3. Desenvolvimento comercial: recriação da XLead em HTML e CSS (`demos/XLeadInterface.tsx`), com câmara ligada ao scroll (`XLeadStory.tsx`).
4. Eficiência operacional: email, documento e formulário reunidos num registo pronto para revisão (`demos/ProcessStage.tsx`).
5. Presença digital: website de um estúdio de arquitetura fictício, versão móvel própria e área de cliente (`demos/Showcase*.tsx`).
6. Diagnóstico, implementação e formação.
7. Convite para a consulta gratuita (`/book`).

Todas as demonstrações estão identificadas como ilustrativas. Não há clientes, métricas, emails ou dados reais. Os rótulos da XLead seguem as funções públicas do produto e o logótipo é o de xlead.app.

## Tipografia e tema

IBM Plex Sans em todas as páginas institucionais portuguesas (`src/components/pt/theme.ts`), com os tokens em `theme.module.css`. Newsreader só dentro do website demonstrativo.

## Movimento

- CSS: entrada do hero, menu e microinterações.
- GSAP com ScrollTrigger (`motion/gsap.ts`): entradas, câmara da XLead, timeline da automatização, composição da presença digital.
- O HTML mostra o estado final; o GSAP define os estados iniciais. Sem JavaScript ou com `prefers-reduced-motion`, a página fica completa e parada.
- Sem `pin` nem scroll-jacking: o único elemento fixo é o palco `position: sticky` da XLead em ecrãs com pelo menos 900 × 700.

GSAP é distribuído sob a [licença "no charge" da GreenSock/Webflow](https://gsap.com/standard-license), que permite uso comercial.

## Imagens

Em `public/home/`. Fotografias da [Pexels](https://www.pexels.com/license/) (uso comercial, sem atribuição obrigatória). As pessoas não são clientes nem equipa da ForScale.

| Ficheiro | ID Pexels |
| --- | --- |
| `hero.webp`, `og-home.jpg` | 7642116 |
| `diagnostico.webp` | 3862603 |
| `formacao.webp` | 3862627 |
| `convite.webp` | 4484149 |
| `studio-hero.webp` | 12437963 |
| `studio-casa-1.webp` | 10981670 |
| `studio-casa-2.webp` | 38344729 |
| `studio-casa-3.webp` | 7031590 |
