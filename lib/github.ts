import { z } from "zod";
import { githubSnapshot } from "@/data/github-snapshot";

const LOGIN = "TonyCse";
const API_URL = "https://api.github.com/graphql";
const REVALIDATE_SECONDS = 6 * 60 * 60;

const QUERY = `query ($login: String!) {
  user(login: $login) {
    repositories(privacy: PUBLIC, ownerAffiliations: OWNER, first: 100, orderBy: { field: PUSHED_AT, direction: DESC }) {
      totalCount
      nodes { name url pushedAt primaryLanguage { name } }
    }
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

export type Level = 0 | 1 | 2 | 3 | 4;

export type GitHubStats = {
  source: "live" | "snapshot";
  /** Date du relevé, au format AAAA-MM-JJ. */
  reportDate: string;
  publicRepos: number;
  totalContributions: number;
  activeDays: number;
  bestDay: { count: number; date: string };
  /** Un jour par case du graphe, dans l'ordre chronologique. */
  days: { date: string; level: Level }[];
  /** Langage principal de chaque dépôt, avant regroupement. */
  languages: { name: string; count: number }[];
  latestRepos: { name: string; url: string; language: string | null; pushedAt: string }[];
};

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

const ResponseSchema = z.object({
  data: z
    .object({
      user: z
        .object({
          repositories: z.object({
            totalCount: z.number(),
            nodes: z.array(
              z.object({
                name: z.string(),
                url: z.string(),
                pushedAt: z.string(),
                primaryLanguage: z.object({ name: z.string() }).nullable(),
              }),
            ),
          }),
          contributionsCollection: z.object({
            contributionCalendar: z.object({
              totalContributions: z.number(),
              weeks: z.array(
                z.object({
                  contributionDays: z.array(
                    z.object({
                      date: z.string(),
                      contributionCount: z.number(),
                      contributionLevel: z.enum(Object.keys(LEVELS) as [keyof typeof LEVELS, ...(keyof typeof LEVELS)[]]),
                    }),
                  ),
                }),
              ),
            }),
          }),
        })
        .nullable(),
    })
    .nullable(),
  errors: z.array(z.object({ message: z.string() })).optional(),
});

type Response = z.infer<typeof ResponseSchema>;

function aggregateLanguages(nodes: { primaryLanguage: { name: string } | null }[]) {
  const counts = new Map<string, number>();
  for (const node of nodes) {
    const name = node.primaryLanguage?.name;
    if (!name) continue;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}

function toStats(response: Response): GitHubStats {
  const user = response.data?.user;
  if (!user) throw new Error("Réponse GitHub sans utilisateur");

  const calendar = user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS[day.contributionLevel],
    })),
  );
  if (days.length === 0) throw new Error("Calendrier GitHub vide");

  const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);
  const nodes = user.repositories.nodes;

  return {
    source: "live",
    // Dernier jour du calendrier = jour du relevé (évite new Date(), refusé au prérendu).
    reportDate: days[days.length - 1].date,
    publicRepos: user.repositories.totalCount,
    totalContributions: calendar.totalContributions,
    activeDays: days.filter((d) => d.count > 0).length,
    bestDay: { count: best.count, date: best.date },
    days: days.map(({ date, level }) => ({ date, level })),
    languages: aggregateLanguages(nodes),
    latestRepos: nodes
      .filter((node) => node.name !== LOGIN)
      .slice(0, 3)
      .map((node) => ({
        name: node.name,
        url: node.url,
        language: node.primaryLanguage?.name ?? null,
        pushedAt: node.pushedAt.slice(0, 10),
      })),
  };
}

/**
 * Données GitHub : API GraphQL si GITHUB_TOKEN est défini, sinon (ou en cas
 * d'échec) le relevé de data/github-snapshot.ts.
 */
export async function getGitHubStats(): Promise<GitHubStats> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return githubSnapshot;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-site",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: LOGIN } }),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`GitHub a répondu ${res.status}`);

    const parsed = ResponseSchema.parse(await res.json());
    if (parsed.errors?.length) throw new Error(parsed.errors[0].message);
    return toStats(parsed);
  } catch (error) {
    console.warn("GitHub : repli sur le relevé local.", error);
    return githubSnapshot;
  }
}

/** Regroupe les langages pour la barre : CSS et SCSS ensemble, le reste en « autres ». */
export const LANGUAGE_GROUPS = [
  "JavaScript",
  "HTML",
  "TypeScript",
  "CSS · SCSS",
  "Vue",
  "autres",
] as const;

export type LanguageGroup = (typeof LANGUAGE_GROUPS)[number];

function groupOf(name: string): LanguageGroup {
  if (name === "CSS" || name === "SCSS") return "CSS · SCSS";
  if ((LANGUAGE_GROUPS as readonly string[]).includes(name)) return name as LanguageGroup;
  return "autres";
}

export function groupLanguages(languages: GitHubStats["languages"]) {
  const totals = new Map<LanguageGroup, number>();
  for (const lang of languages) {
    const group = groupOf(lang.name);
    totals.set(group, (totals.get(group) ?? 0) + lang.count);
  }
  const groups = LANGUAGE_GROUPS.map((label) => ({ label, count: totals.get(label) ?? 0 })).filter(
    (g) => g.count > 0,
  );
  const total = groups.reduce((sum, g) => sum + g.count, 0);
  return { groups, total };
}
