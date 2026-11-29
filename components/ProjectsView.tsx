"use client";

import { useState, type ReactNode } from "react";
import { PROJECT_TABS } from "@/data/projects";

type View = "cartes" | "liste";
type Tab = (typeof PROJECT_TABS)[number]["id"];

/* Le filtre agit en CSS (voir globals.css, règles [data-filter]) : les éléments portent leurs onglets dans data-cats. */

/** Titre de section, onglets de catégorie, puis choix entre la vue cartes (par défaut) et la vue liste. */
export default function ProjectsView({
  header,
  cards,
  list,
}: {
  header: ReactNode;
  cards: ReactNode;
  list: ReactNode;
}) {
  const [view, setView] = useState<View>("cartes");
  const [tab, setTab] = useState<Tab>("tous");

  return (
    <>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        {header}
        <div role="group" aria-label="Affichage des projets" className="flex gap-1">
          <button
            type="button"
            aria-label="Vue liste"
            aria-pressed={view === "liste"}
            onClick={() => setView("liste")}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-70 ${
              view === "liste" ? "text-ink" : "text-muted"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Vue cartes"
            aria-pressed={view === "cartes"}
            onClick={() => setView("cartes")}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center hover:opacity-70 ${
              view === "cartes" ? "text-ink" : "text-muted"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
              <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
              <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
              <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
              <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
            </svg>
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Filtrer les projets" className="mb-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px]">
        {PROJECT_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-11 py-3 underline-offset-4 hover:opacity-70 ${
              tab === t.id ? "text-ink underline" : "text-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div data-filter={tab}>{view === "cartes" ? cards : list}</div>
    </>
  );
}
