"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";

export type PickerGroup = {
  /** Country code, "US" or "CA". */
  code: string;
  /** "United States", in the page's language. */
  title: string;
  regions: { slug: string; name: string; href: string }[];
};

/** Lower case without accents, so "quebec" finds "Québec". */
const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

/**
 * Every region with a guide, as links grouped by country, with a box that
 * filters them as you type. The full lists are in the server HTML, so the
 * links work and are crawlable without JavaScript.
 */
export function RegionPicker({
  groups,
  map,
  labels,
}: {
  groups: PickerGroup[];
  /** Shown under the search box while nothing is typed. */
  map?: ReactNode;
  labels: {
    find: string;
    placeholder: string;
    /** "{query}" is replaced with what was typed. */
    noMatch: string;
  };
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const q = fold(query);
  const searching = q.length > 0;
  const shown = groups.map((g) => ({
    ...g,
    regions: searching
      ? g.regions.filter((r) => fold(r.name).includes(q) || r.slug === q)
      : g.regions,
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

      {shown.map((g) => (
        <div key={g.code} hidden={g.regions.length === 0} className="mt-5">
          {groups.length > 1 && (
            <h3 className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">
              {g.title}
            </h3>
          )}
          <ul className="mt-2 columns-2 gap-x-6 text-sm sm:columns-3">
            {g.regions.map((region) => (
              <li key={region.slug} className="break-inside-avoid">
                <Link
                  href={region.href}
                  data-region={region.slug}
                  data-source={searching ? "search" : "list"}
                  className="-mx-2 block rounded-md px-2 py-1.5 font-medium text-emerald-700 transition hover:bg-emerald-50 hover:text-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950"
                >
                  {region.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="mt-5 text-sm text-neutral-600 empty:hidden dark:text-neutral-400" role="status">
        {searching && matches === 0 ? labels.noMatch.replace("{query}", query.trim()) : ""}
      </p>
    </div>
  );
}
