export type ProjectStatus = "en ligne" | "en cours" | "en local" | "outil interne";

/** Onglets de filtre : perso, sites clients, formation. Un projet peut être dans plusieurs onglets. */
export type ProjectCategory = "perso" | "sites-clients" | "formation";

export type ProjectLink = { label: string; href: string };

export type Project = {
  /** Identifiant unique. */
  slug: string;
  title: string;
  status: ProjectStatus;
  description: string;
  chips: string[];
  links: ProjectLink[];
  /** Onglets dans lesquels apparaît le projet (en plus de « Tous »). */
  categories: ProjectCategory[];
  /** Carte vedette, sur toute la largeur. */
  featured?: boolean;
  /** Vidéo de présentation dans public/ : remplace la capture, lue en boucle muette. */
  video?: string;
  /** Miniature dans public/projets/ : `{thumb}-light.webp` et `{thumb}-dark.webp`, selon le thème. */
  thumb?: string;
};

const GLHF_DESCRIPTION =
  "Plateforme esports pour créer, gérer et rejoindre des tournois en ligne. Mon projet de fin d'études.";

export const projects: Project[] = [
  {
    slug: "bibliotech",
    title: "BiblioTech",
    status: "en ligne",
    description:
      "La bibliothèque des talents tech : chaque profil est un livre rangé sur une étagère en 3D, à prendre, ouvrir et feuilleter. Tu envoies ton CV, Gemini remplit le profil.",
    chips: ["Next.js", "Three.js", "API Gemini", "Prisma"],
    links: [{ label: "site", href: "https://www.bibliotech-app.com/" }],
    categories: ["perso"],
    featured: true,
    video: "/projets/BiblioTech_presentation.mp4",
  },
  {
    slug: "glhf",
    title: "GLHF",
    status: "en ligne",
    description: GLHF_DESCRIPTION,
    chips: ["Brackets", "Abonnements", "Dashboard admin"],
    links: [
      { label: "site", href: "https://www.gl-hf.site/" },
      { label: "code", href: "https://github.com/TonyCse/GLHF" },
    ],
    categories: ["formation"],
    thumb: "/projets/glhf",
  },
  {
    slug: "glhf-presentation",
    title: "GLHF présentation",
    status: "en ligne",
    description: GLHF_DESCRIPTION,
    chips: ["Brackets", "Abonnements", "Dashboard admin"],
    links: [{ label: "présentation", href: "https://presentation-glhf.vercel.app/" }],
    categories: ["perso"],
    thumb: "/projets/glhf-presentation",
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
    categories: ["perso"],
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
    categories: ["perso"],
    thumb: "/projets/maison",
  },
  {
    slug: "sites-vitrines",
    title: "Sites vitrines",
    status: "en ligne",
    description:
      "Sites vitrines et premium animés avec GSAP, intégrés en autonomie chez Spider-VO.",
    chips: ["HTML", "CSS", "JS", "Three.js"],
    links: [
      { label: "Also", href: "https://spider-vo.net/349/accueil" },
      { label: "agencycar.fr", href: "https://agencycar.fr" },
      { label: "boleed.fr", href: "https://boleed.fr" },
    ],
    categories: ["sites-clients"],
    thumb: "/projets/sites-vitrines",
  },
  {
    slug: "page-builder",
    title: "Page builder",
    status: "en local",
    description:
      "La bibliothèque de composants réutilisables créée pour l'équipe Spider-VO : −70 % sur le temps d'intégration des sites.",
    chips: ["HTML", "CSS", "JavaScript"],
    links: [],
    categories: ["sites-clients"],
    thumb: "/projets/page-builder",
  },
  {
    slug: "groupomania",
    title: "Groupomania",
    status: "en local",
    description:
      "Réseau social d'entreprise : comptes, posts avec médias, rôle modérateur. Projet de formation OpenClassrooms.",
    chips: ["Node.js", "Vue.js", "MySQL"],
    links: [],
    categories: ["formation"],
    thumb: "/projets/groupomania",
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
    categories: ["formation"],
    thumb: "/projets/pokedex",
  },
];

/** Libellés des onglets, dans l'ordre d'affichage. « tous » n'a pas de catégorie. */
export const PROJECT_TABS: { id: "tous" | ProjectCategory; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "perso", label: "Perso" },
  { id: "sites-clients", label: "Sites clients" },
  { id: "formation", label: "Formation" },
];
