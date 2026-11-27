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
  mono?: string;
};

export type StackRow = {
  label: string;
  items: StackItem[];
};

export const stackRows: StackRow[] = [
  {
    label: "FRONT",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "Angular", icon: SiAngular },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Sass", icon: SiSass },
      { name: "GSAP", icon: SiGreensock },
      { name: "Vuetify", icon: SiVuetify },
      { name: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    label: "LANGAGES",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
    ],
  },
  {
    label: "BACK & DATA",
    items: [
      { name: "Prisma", icon: SiPrisma },
      { name: "PostgreSQL · Neon", icon: SiPostgresql },
      { name: "NextAuth", mono: "Na" },
      { name: "Zod", icon: SiZod },
    ],
  },
  {
    label: "OUTILS",
    items: [
      { name: "Git · GitHub Actions", icon: SiGit },
      { name: "Vercel", icon: SiVercel },
      { name: "WordPress", icon: SiWordpress },
      { name: "Lighthouse", icon: SiLighthouse },
    ],
  },
  {
    label: "IA",
    items: [
      { name: "Claude Code", icon: SiClaude },
      { name: "Claude", icon: SiClaude },
      { name: "ChatGPT", mono: "Gp" },
      { name: "Codex", mono: "Cx" },
      { name: "Gemini", icon: SiGooglegemini },
    ],
  },
];
