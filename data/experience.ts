/** Segment de texte : brut, en gras, ou lien. */
export type Segment = string | { strong: string } | { link: string; href: string };

export type Job = {
  initials: string;
  /** Logo de l'entreprise, dans public/. Remplace les initiales dans la tuile. */
  logo?: string;
  /** Logo inversé en mode sombre (logo noir). */
  invertLogo?: boolean;
  title: string;
  /** Texte gris qui suit le titre, par exemple « — alternance ». */
  suffix?: string;
  company: string;
  sector?: string;
  dates: string;
  bullets?: Segment[][];
  paragraph?: Segment[];
  /** Note manuscrite hors colonne, pour cette entrée uniquement. */
  note?: string;
};

export type Education = {
  title: string;
  detail: string;
  dates: string;
  /** Logo de l'école ou de l'organisme, dans public/. */
  logo?: string;
  /** Logo inversé en mode sombre (logo noir). */
  invertLogo?: boolean;
};

export const jobs: Job[] = [
  {
    initials: "SV",
    logo: "/logos/spider-vo.jpg",
    invertLogo: true,
    title: "Développeur full-stack",
    suffix: "— alternance",
    company: "Spider-VO",
    sector: "pôle agence digitale, secteur automobile",
    dates: "2024 — 2026",
    bullets: [
      ["Intégration en autonomie de près de 50 sites vitrines, de la maquette à la mise en ligne."],
      [
        "Création, à mon initiative, d'un page builder à base de composants : ",
        { strong: "−70 % sur le temps d'intégration" },
        ".",
      ],
      ["Performances optimisées : Lighthouse de 50 à 80."],
      [
        "Sites vitrines et premium animés avec GSAP — ",
        { link: "Also", href: "https://spider-vo.net/349/accueil" },
        ", ",
        { link: "agencycar.fr", href: "https://agencycar.fr" },
        ", ",
        { link: "boleed.fr", href: "https://boleed.fr" },
        ".",
      ],
    ],
  },
  {
    initials: "HB",
    logo: "/logos/habiteo.png",
    title: "Développeur front-end",
    suffix: "— stage 6 mois",
    company: "Habiteo",
    sector: "proptech immobilier",
    dates: "2022 — 2023",
    paragraph: [
      "Évolutions d'interface sur 2 applications web en Vue.js, Vuetify et TypeScript : 3 à 5 tickets Jira par semaine, en autonomie.",
    ],
  },
  {
    initials: "MF",
    logo: "/logos/dgfip.svg",
    invertLogo: true,
    title: "Agent de sécurité",
    company: "Ministère des Finances",
    sector: "data center",
    dates: "2017 — 2022",
    paragraph: ["Avant le code : la sécurité physique d'un data center."],
    note: "j'ai gardé des serveurs avant d'en déployer",
  },
];

export const education: Education[] = [
  {
    title: "Bac+4 Développeur web full stack",
    detail: "Cloud Campus, en alternance — diplôme obtenu avec GLHF",
    dates: "2024 — 2026",
    logo: "/logos/cloud-campus.png",
  },
  {
    title: "Bac+2 Développeur web full stack",
    detail: "OpenClassrooms",
    dates: "2021 — 2022",
    logo: "/logos/openclassrooms.png",
  },
  {
    title: "Formation IA & prompt engineering",
    detail: "Spider-VO Paris",
    dates: "10/2025 (1 semaine)",
    logo: "/logos/spider-vo.jpg",
    invertLogo: true,
  },
];
