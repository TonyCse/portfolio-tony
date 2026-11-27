import type { GitHubStats } from "@/lib/github";

const MONTHS = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
];

/** Nom du mois au-dessus de la première semaine de chaque mois. */
function monthLabels(days: GitHubStats["days"]) {
  const weeks = Math.ceil(days.length / 7);
  let previous = -1;
  return Array.from({ length: weeks }, (_, week) => {
    const first = days[week * 7];
    if (!first) return "";
    const month = new Date(`${first.date}T00:00:00Z`).getUTCMonth();
    const label = month !== previous ? MONTHS[month] : "";
    previous = month;
    return label;
  });
}

/** Graphe 7 lignes × 53 semaines, défilable sur mobile. */
export default function ContributionGraph({
  days,
  summary,
}: {
  days: GitHubStats["days"];
  summary: string;
}) {
  const labels = monthLabels(days);

  return (
    <div className="mt-4 overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="grid h-3.5 grid-cols-[repeat(53,minmax(0,1fr))] gap-[3px] font-mono text-[10px] leading-none text-muted">
          {labels.map((label, i) => (
            <span key={i} className="whitespace-nowrap">
              {label}
            </span>
          ))}
        </div>

        <div role="img" aria-label={summary} className="mt-1.5 flex flex-col gap-[3px]">
          {/* Une ligne = un calque du mode « redessiner » (data-layer) : une semaine par colonne. */}
          {Array.from({ length: 7 }, (_, row) => {
            const weeks = Math.ceil(days.length / 7);
            return (
              <div
                key={row}
                data-layer
                className="grid grid-cols-[repeat(53,minmax(0,1fr))] gap-[3px]"
              >
                {Array.from({ length: weeks }, (_, week) => {
                  const day = days[week * 7 + row];
                  return day ? (
                    <span key={week} className={`lv l${day.level}`} title={day.date} />
                  ) : (
                    <span key={week} />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1 font-mono text-[10px] text-muted">
        moins
        {([0, 1, 2, 3, 4] as const).map((level) => (
          <span key={level} className={`lv l${level} w-[10px]`} />
        ))}
        plus
      </div>
    </div>
  );
}
