import { Newsreader } from "next/font/google";

export const studioFont = Newsreader({
  subsets: ["latin"],
  variable: "--font-studio",
  display: "swap",
  preload: false,
});

/** Fictional architecture studio shown in the digital presence demo. */
export const studio = {
  name: "Atelier Vão",
  kicker: "Arquitetura e interiores",
  headline: "Casas pensadas a partir da luz.",
  intro: "Projetamos habitações e espaços de trabalho, do estudo prévio ao acompanhamento da obra.",
  nav: ["Projetos", "Estúdio", "Processo"],
  cta: "Marcar conversa",
  projects: [
    { name: "Casa do Pinhal", kind: "Habitação", image: "/home/studio-casa-1.webp" },
    { name: "Pátio em betão", kind: "Reabilitação", image: "/home/studio-casa-2.webp" },
    { name: "Apartamento na Baixa", kind: "Interiores", image: "/home/studio-casa-3.webp" },
  ],
};
