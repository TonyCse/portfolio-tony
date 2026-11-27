import type { GitHubStats } from "@/lib/github";

/*
 * Relevé de secours, utilisé si GITHUB_TOKEN manque ou si l'API échoue.
 * Relevé du 25 nov. 2026. Calendrier : 368 jours à partir du dimanche 2025-11-23,
 * un chiffre par jour (0 à 4) dans levels.
 */
const levels =
  "00000000000000000000000000000000010000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000001000200000000000000000000000000000000000000000000002000000010000002101040000010000000000000021110000000000000000000000000000000000000000010000000000000000000000011100000000000000000013010002232000110100001002100000310111001000000000000000041";

const START_UTC = Date.UTC(2025, 10, 23);

function dayAt(index: number): string {
  return new Date(START_UTC + index * 864e5).toISOString().slice(0, 10);
}

export const githubSnapshot: GitHubStats = {
  source: "snapshot",
  reportDate: "2026-11-25",
  publicRepos: 36,
  totalContributions: 306,
  activeDays: 40,
  bestDay: { count: 35, date: "2026-11-24" },
  days: Array.from(levels, (c, i) => ({
    date: dayAt(i),
    level: Number(c) as 0 | 1 | 2 | 3 | 4,
  })),
  languages: [
    { name: "JavaScript", count: 11 },
    { name: "HTML", count: 8 },
    { name: "TypeScript", count: 4 },
    { name: "CSS", count: 3 },
    { name: "SCSS", count: 1 },
    { name: "Vue", count: 3 },
    { name: "PHP", count: 2 },
    { name: "Python", count: 1 },
  ],
  latestRepos: [
    {
      name: "desklib",
      url: "https://github.com/TonyCse/desklib",
      language: "TypeScript",
      pushedAt: "2026-11-25",
    },
    {
      name: "GLHF",
      url: "https://github.com/TonyCse/GLHF",
      language: "TypeScript",
      pushedAt: "2026-08-14",
    },
    {
      name: "Portfolio-React",
      url: "https://github.com/TonyCse/Portfolio-React",
      language: "JavaScript",
      pushedAt: "2026-07-03",
    },
  ],
};
