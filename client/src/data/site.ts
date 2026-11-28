export const participationUrl = "https://linktr.ee/MOVIMENTESEIF";
export const supportUrl = "https://docs.google.com/forms/d/e/1FAIpQLSekG0NmLR3WTT_G77BDiGLqOqH3hnkpYVWSuNLesVWmVEHtTg/viewform?usp=header";
export const instagramUrl = "https://www.instagram.com/movimentese_if/";
export const contactEmail = "movimenteseif@gmail.com";

export const navigation = [
  { id: "inicio", label: "Início", href: "/" },
  { id: "atividades", label: "Atividades", href: "/atividades/" },
  { id: "sobre", label: "Sobre", href: "/sobre/" },
  { id: "equipe", label: "Equipe", href: "/equipe/" },
] as const;

export type PublicPage = (typeof navigation)[number]["id"];
