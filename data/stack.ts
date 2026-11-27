import type { IconType } from "react-icons/lib";
import {
  SiAngular,
  SiBootstrap,
  SiClaude,
  SiCss,
  SiGit,
  SiGooglegemini,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiLighthouse,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSass,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
  SiVuetify,
  SiWordpress,
  SiZod,
} from "react-icons/si";

export type StackItem = {
  name: string;
  /** Logo Simple Icons. Sans logo, on affiche le carré monogramme `mono`. */
  icon?: IconType;
  /** Couleur de marque du logo ; currentColor = suit le thème. */
  color?: string;
  mono?: string;
  /** Logo image dans public/logos/ ; inversé en mode sombre si noir. */
  image?: string;
};

export type StackRow = {
  label: string;
  items: StackItem[];
};

export const stackRows: StackRow[] = [
  {
    label: "FRONT",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Vue.js", icon: SiVuedotjs, color: "#4FC08D" },
      { name: "Angular", icon: SiAngular, color: "#DD0031" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Sass", icon: SiSass, color: "#CC6699" },
      { name: "GSAP", icon: SiGreensock, color: "#88CE02" },
      { name: "Vuetify", icon: SiVuetify, color: "#1867C0" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
    ],
  },
  {
    label: "LANGAGES",
    items: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
    ],
  },
  {
    label: "BACK & DATA",
    items: [
      { name: "Prisma", icon: SiPrisma, color: "currentColor" },
      { name: "PostgreSQL · Neon", icon: SiPostgresql, color: "#4169E1" },
      { name: "NextAuth", mono: "Na" },
      { name: "Zod", icon: SiZod, color: "#3E67B1" },
    ],
  },
  {
    label: "OUTILS",
    items: [
      { name: "Git · GitHub Actions", icon: SiGit, color: "#F05032" },
      { name: "Vercel", icon: SiVercel, color: "currentColor" },
      { name: "WordPress", icon: SiWordpress, color: "#21759B" },
      { name: "Lighthouse", icon: SiLighthouse, color: "#F44B21" },
    ],
  },
  {
    label: "IA",
    items: [
      { name: "Claude Code", icon: SiClaude, color: "#D97757" },
      { name: "Claude", icon: SiClaude, color: "#D97757" },
      { name: "ChatGPT", image: "/logos/chatgpt.webp" },
      { name: "Codex", image: "/logos/codex-logo.png" },
      { name: "Gemini", icon: SiGooglegemini, color: "#8E75B2" },
    ],
  },
];
