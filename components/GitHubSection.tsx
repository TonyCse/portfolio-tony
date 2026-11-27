import { getGitHubStats, groupLanguages } from "@/lib/github";
import Card from "./Card";
import ContributionGraph from "./ContributionGraph";
import Note from "./Note";
import SectionLabel from "./SectionLabel";

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "var(--ink)",
  HTML: "color-mix(in srgb, var(--ink) 62%, var(--paper))",
  TypeScript: "var(--acc)",
  "CSS · SCSS": "color-mix(in srgb, var(--ink) 38%, var(--paper))",
  Vue: "color-mix(in srgb, var(--ink) 20%, var(--paper))",
  autres: "var(--line)",
};

const MONTHS_LONG = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

function shortDate(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_LONG[m - 1]}`;
}

function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_LONG[m - 1]} ${y}`;
}

function Tile({ value, label }: { value: number; label: string }) {
  return (
    <Card className="flex-[1_1_130px] gap-1.5 px-[18px] py-4">
      <div className="text-[26px] font-semibold tracking-[-0.03em]">{value}</div>
      <div className="font-mono text-[11px] text-muted">{label}</div>
    </Card>
  );
}

export default async function GitHubSection() {
  const stats = await getGitHubStats();
  const { groups, total } = groupLanguages(stats.languages);
  const summary = `Graphe des contributions GitHub sur 12 mois : ${stats.totalContributions} contributions, ${stats.activeDays} jours actifs`;

  return (
    <section id="github" className="sec px-8 py-12 max-[680px]:px-5 max-[680px]:py-9">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <SectionLabel>github / TonyCse</SectionLabel>
        <a
          href="https://github.com/TonyCse"
          target="_blank"
          rel="noreferrer"
          className="py-3 font-mono text-[13px] text-muted hover:opacity-70"
        >
          voir le profil ↗
        </a>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative">
          <Note side="left" arrow="down" top={40} inset>
            branché en direct sur l&apos;API GitHub
          </Note>
          <Card className="p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="text-[15px] font-semibold">
                {stats.totalContributions} contributions{" "}
                <span className="font-normal text-muted">sur les 12 derniers mois</span>
              </div>
              <span className="font-mono text-[11px] text-muted">
                relevé du {longDate(stats.reportDate)}
              </span>
            </div>
            <ContributionGraph days={stats.days} summary={summary} />
          </Card>
        </div>

        <div className="flex flex-wrap gap-4">
          <Tile value={stats.publicRepos} label="dépôts publics" />
          <Tile value={stats.totalContributions} label="contributions / an" />
          <Tile value={stats.activeDays} label="jours actifs" />
          <Tile value={stats.bestDay.count} label="record en un jour" />
        </div>

        <div className="grid grid-cols-1 gap-4 min-[681px]:grid-cols-2">
          <Card className="gap-3.5 p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[15px] font-semibold">Langages</h3>
              <span className="font-mono text-[11px] text-muted">principal, par dépôt</span>
            </div>
            <div
              role="img"
              aria-label={`Langage principal des dépôts : ${groups.map((g) => `${g.label} ${g.count}`).join(", ")}`}
              className="flex h-2.5 gap-0.5 overflow-hidden rounded-[5px]"
            >
              {groups.map((g) => (
                <span
                  key={g.label}
                  style={{ width: `${(g.count / total) * 100}%`, background: LANGUAGE_COLORS[g.label] }}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 font-mono text-[12px]">
              {groups.map((g) => (
                <span key={g.label} className="flex items-center gap-[7px]">
                  <i
                    aria-hidden="true"
                    className="size-[9px] rounded-[2px]"
                    style={{ background: LANGUAGE_COLORS[g.label] }}
                  />
                  {g.label} <span className="text-muted">{g.count}</span>
                </span>
              ))}
            </div>
          </Card>

          <Card className="px-5 pt-[18px] pb-2">
            <div className="mb-1.5 flex items-baseline justify-between">
              <h3 className="text-[15px] font-semibold">Dernière activité</h3>
              <span className="font-mono text-[11px] text-muted">dépôts</span>
            </div>
            {stats.latestRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 justify-between gap-2.5 border-t border-line py-3 font-mono text-[12px] hover:opacity-70"
              >
                <span>
                  {repo.name}
                  {repo.language && <span className="text-muted"> · {repo.language}</span>}
                </span>
                <span className="text-muted">{shortDate(repo.pushedAt)}</span>
              </a>
            ))}
          </Card>
        </div>
      </div>
    </section>
  );
}
