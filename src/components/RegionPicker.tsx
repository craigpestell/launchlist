"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";

export type PickerGroup = {
  /** Country code, "US" or "CA". */
  code: string;
  /** "United States" */
  title: string;
  regions: { slug: string; name: string; href: string }[];
};

const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

/**
 * Every region with a guide, as links grouped by country, with a box that
 * filters them as you type. With tabs, one country shows at a time (a search
 * looks across all of them). The full lists are in the server HTML, so the
 * links work and are crawlable without JavaScript.
 */
export function RegionPicker({
  groups,
  tabs = false,
  panels = {},
  map,
  labels,
}: {
  groups: PickerGroup[];
  tabs?: boolean;
  /** Shown at the top of a country's tab (its map), keyed by country code. */
  panels?: Record<string, ReactNode>;
  /** Shown under the search box while nothing is typed (the combined map). */
  map?: ReactNode;
  labels: { find: string; placeholder: string; /** "{query}" is replaced with what was typed. */
    noMatch: string;
    /** Accessible name of the tab list. */
    tabs?: string;
  };
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(groups[0]?.code);
  const q = fold(query);
  const searching = q.length > 0;
  const shown = groups.map((g) => ({
    ...g,
    regions: searching ? g.regions.filter((r) => fold(r.name).includes(q) || r.slug === q) : g.regions,
  }));
  const matches = shown.reduce((n, g) => n + g.regions.length, 0);

  return (
    <div className="mt-6">
      <label htmlFor={`${id}-find`} className="block text-sm font-medium">
        {labels.find}
      </label>
      <input
        id={`${id}-find`}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={labels.placeholder}
        autoComplete="off"
        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 text-base placeholder:text-neutral-500 dark:border-neutral-700"
      />

      {!searching && map}

      {tabs && !searching && groups.length > 1 && (
        <div role="tablist" aria-label={labels.tabs} className="mt-5 flex gap-2">
          {groups.map((g) => (
            <button
              key={g.code}
              type="button"
              role="tab"
              id={`${id}-tab-${g.code}`}
              aria-selected={tab === g.code}
              aria-controls={`${id}-panel-${g.code}`}
              onClick={() => setTab(g.code)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                tab === g.code
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-neutral-300 hover:border-emerald-600 dark:border-neutral-700"
              }`}
            >
              {g.title} <span className={tab === g.code ? "text-emerald-100" : "text-neutral-500"}>{g.regions.length}</span>
            </button>
          ))}
        </div>
      )}

      {shown.map((g) => {
        const hidden = g.regions.length === 0 || (tabs && !searching && groups.length > 1 && tab !== g.code);
        return (
          <div
            key={g.code}
            id={`${id}-panel-${g.code}`}
            role={tabs && groups.length > 1 && !searching ? "tabpanel" : undefined}
            aria-labelledby={tabs && groups.length > 1 && !searching ? `${id}-tab-${g.code}` : undefined}
            hidden={hidden}
            className="mt-5"
          >
            {!searching && panels[g.code]}
            {groups.length > 1 && (!tabs || searching) && (
              <h3 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">
                {g.title}
              </h3>
            )}
            <ul className="mt-2 columns-2 gap-x-6 text-sm sm:columns-3">
              {g.regions.map((region) => (
                <li key={region.slug} className="break-inside-avoid">
                  <Link
                    href={region.href}
                    className="-mx-2 block rounded-md px-2 py-1.5 font-medium text-emerald-700 transition hover:bg-emerald-50 hover:text-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950"
                  >
                    {region.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      {searching && matches === 0 && (
        <p className="mt-5 text-sm text-neutral-600 dark:text-neutral-400" role="status">
          {labels.noMatch.replace("{query}", query.trim())}
        </p>
      )}
    </div>
  );
}
