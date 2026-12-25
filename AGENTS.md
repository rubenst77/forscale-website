<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Rules of this website

- Read `README.md` first. It says where each thing lives.
- Four languages: English (the base, at the root), Portuguese (`/pt`), French (`/fr`), and Spanish (`/es`). A text that changes in one language changes in the four. `src/content/locales/en.ts` defines the shape, and TypeScript fails when a text is missing.
- Portuguese must read naturally in Portugal and in Brazil. Avoid words that differ: equipa/equipe, contacto/contato, utilizador/usuário, registo/registro, ecrã/tela, "está a fazer"/"está fazendo".
- French uses "vous" and a non-breaking space before `:` `;` `?` `!`. Spanish uses "usted".
- Never use em or en dashes in the texts. Page titles use `|`.
- Keep the animations, colours, and sections as they are unless the task asks for a change.
- Never write keys or passwords in the code or in commits.
