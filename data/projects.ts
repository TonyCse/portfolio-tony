export type ProjectStatus = "en ligne" | "en cours" | "en local" | "outil interne";

export type ProjectLink = { label: string; href: string };

export type Project = {
  /** Identifiant unique. */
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
  /** Miniature dans public/projets/ : `{thumb}-light.webp` et `{thumb}-dark.webp`, selon le thème. */
  thumb?: string;
};

export const projects: Project[] = [
  {
    slug: "bibliotech",
    title: "BiblioTech",
    status: "en ligne",
    description:
      "La bibliothèque des talents tech : chaque profil est un livre rangé sur une étagère en 3D, à prendre, ouvrir et feuilleter. Tu envoies ton CV, Gemini remplit le profil.",
    chips: ["Next.js", "Three.js", "API Gemini", "Prisma"],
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
    thumb: "/projets/glhf",
  },
  {
    slug: "desklib",
    title: "Desk'lib",
    status: "en ligne",
    description:
      "Outil interne de réservation de bureaux en flex office : on choisit sa place sur un plan d'étage interactif.",
    chips: ["TypeScript", "Monorepo", "Playwright", "Docker"],
    links: [
      { label: "site", href: "https://desklib.vercel.app/" },
      { label: "code", href: "https://github.com/TonyCse/desklib" },
    ],
    thumb: "/projets/desklib",
  },
  {
    slug: "home-os",
    title: "Home OS (maison)",
    status: "en ligne",
    description:
      "L'appart modélisé en voxels, en 3D, et tout ce qui le fait tourner : routines, inventaire des placards et du frigo, liste de courses, dépenses et entretien.",
    chips: ["Next.js", "Three.js", "Prisma", "Web Push"],
    links: [],
    thumb: "/projets/maison",
  },
  {
    slug: "page-builder",
    title: "Page builder",
    status: "en local",
    description:
      "La bibliothèque de composants réutilisables créée pour l'équipe Spider-VO : −70 % sur le temps d'intégration des sites.",
    chips: ["HTML", "CSS", "JavaScript"],
    links: [],
    thumb: "/projets/page-builder",
  },
];
