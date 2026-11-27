export type ProjectStatus = "en ligne" | "en cours" | "outil interne";

export type ProjectLink = { label: string; href: string };

export type Project = {
  /** Nom de la capture : public/projects/{slug}.webp. */
  slug: string;
  title: string;
  status: ProjectStatus;
  description: string;
  chips: string[];
  links: ProjectLink[];
  /** Carte vedette, sur toute la largeur. */
  featured?: boolean;
  /** Vidéo de présentation dans public/ : remplace la capture, lue en boucle muette. */
  video?: string;
};

export const projects: Project[] = [
  {
    slug: "bibliotech",
    title: "BiblioTech",
    status: "en ligne",
    description:
      "La bibliothèque des talents tech : chaque profil est un livre rangé sur une étagère en 3D, à prendre, ouvrir et feuilleter. Tu envoies ton CV, Gemini remplit le profil.",
    chips: ["Next.js", "Three.js", "Gemini"],
    links: [{ label: "site", href: "https://www.bibliotech-app.com/" }],
    featured: true,
    video: "/projets/BiblioTech_presentation.mp4",
  },
  {
    slug: "glhf",
    title: "GLHF",
    status: "en ligne",
    description:
      "Plateforme esports pour créer, gérer et rejoindre des tournois en ligne. Mon projet de fin d'études.",
    chips: ["Brackets", "Abonnements", "Dashboard admin"],
    links: [
      { label: "site", href: "https://www.gl-hf.site/" },
      { label: "présentation", href: "https://presentation-glhf.vercel.app/" },
      { label: "code", href: "https://github.com/TonyCse/GLHF" },
    ],
  },
  {
    slug: "desklib",
    title: "Desk'lib",
    status: "en cours",
    description:
      "Outil interne de réservation de bureaux en flex office : on choisit sa place sur un plan d'étage interactif.",
    chips: ["Angular", "Angular CDK", "Tailwind CSS"],
    links: [{ label: "code", href: "https://github.com/TonyCse/desklib" }],
  },
  {
    slug: "pokedex",
    title: "Pokédex",
    status: "en ligne",
    description:
      "La première génération en Vue.js : les 151 premiers Pokémon en grille, avec sprite, numéro et types.",
    chips: ["Vue.js", "PokeAPI"],
    links: [
      { label: "site", href: "https://pokedex-tony-cseresznyak.vercel.app/" },
      { label: "code", href: "https://github.com/TonyCse/Pokedex" },
      { label: "démo", href: "https://www.youtube.com/watch?v=WTIMYAG9bks" },
    ],
  },
  {
    slug: "page-builder",
    title: "Page builder",
    status: "outil interne",
    description:
      "La bibliothèque de composants réutilisables créée pour l'équipe Spider-VO : −70 % sur le temps d'intégration des sites.",
    chips: ["Composants", "Outillage"],
    links: [],
  },
];
