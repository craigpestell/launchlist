import type { Metadata } from "next";
import Link from "next/link";
import { CoverageMap } from "@/components/CoverageMap";
import { MAPS } from "@/lib/maps";
import { RegionPicker } from "@/components/RegionPicker";
import { map as northAmerica } from "@/lib/maps/north-america";
import { getDictionary } from "@/lib/i18n/dictionary";
import { coveragePhrase } from "@/lib/i18n/content";
import { localePath, type Locale } from "@/lib/i18n/locales";
import { getLocalizedCoverage } from "@/lib/regions";
import { languageAlternates } from "@/lib/seo";
import { getLocalizedTopics, type Topic } from "@/lib/topics";

export async function generateMetadata(props: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  return {
    alternates: { canonical: localePath(lang, "/"), languages: languageAlternates("/") },
  };
}

const card =
  "block h-full rounded-xl border border-neutral-200 p-4 transition hover:border-emerald-600 dark:border-neutral-800";
const muted = "text-neutral-600 dark:text-neutral-400";

function TopicCards({ topics, locale }: { topics: Topic[]; locale: Locale }) {
  return (
    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
      {topics.map((topic) => (
        <li key={topic.slug}>
          <Link href={localePath(locale, `/topics/${topic.slug}`)} className={card}>
            <span className="block font-medium">{topic.title}</span>
            <span className={`mt-1 block text-sm ${muted}`}>{topic.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function Home(props: PageProps<"/[lang]">) {
  const { lang: locale } = await props.params;
  const t = getDictionary(locale);
  // Every country that has a guide in this language; a country shows up here
  // once its first region is published (and, in another language, translated).
  // Countries come in content/countries.json order, largest first.
  const coverage = getLocalizedCoverage(locale).map((c) => ({
    ...c,
    available: c.regions
      .filter((r) => r.available)
      .sort((a, b) => a.name.localeCompare(b.name, locale)),
    soon: c.regions
      .filter((r) => !r.available)
      .sort((a, b) => a.name.localeCompare(b.name, locale)),
  }));
  const soon = coverage
    .flatMap((c) => c.soon)
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  const guideCount = coverage.reduce((n, c) => n + c.available.length, 0);
  const unitWords = [...new Set(coverage.flatMap((c) => c.names.unit.split(` ${t.site.and} `)))];
  const units =
    unitWords.length <= 1
      ? (unitWords[0] ?? "")
      : `${unitWords.slice(0, -1).join(", ")} ${t.site.and} ${unitWords.at(-1)}`;
  const topics = getLocalizedTopics(locale);
  const business = topics.filter((topic) => topic.group === "business");
  const help = topics.filter((topic) => topic.group === "help");
  const where = coveragePhrase(
    coverage.map((c) => c.country),
    locale,
    t.site.and,
  );

  const sections = [
    { id: "start", title: t.home.start, blurb: t.home.startBlurb(guideCount, units), show: guideCount > 0 },
    { id: "run", title: t.home.run, blurb: t.home.runBlurb, show: business.length > 0 },
    { id: "help", title: t.home.help, blurb: t.home.helpBlurb, show: help.length > 0 },
  ].filter((s) => s.show);

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">{t.home.h1}</h1>
      <p className={`mt-3 ${muted}`}>{t.home.intro(where)}</p>

      <nav aria-label={t.home.sectionsLabel} className="mt-8">
        <ul className="grid gap-3 sm:grid-cols-3">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={card}>
                <span className="block font-medium">{s.title}</span>
                <span className={`mt-1 block text-sm ${muted}`}>{s.blurb}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {guideCount > 0 && (
        <section id="start" className="mt-14 scroll-mt-6" aria-labelledby="start-heading">
          <h2 id="start-heading" className="text-xl font-semibold">
            {t.home.start}
          </h2>
          <p className={`mt-1 text-sm ${muted}`}>{t.home.startIntro(units)}</p>
          <RegionPicker
            groups={coverage.map((c) => ({
              code: c.country.code,
              title: c.names.name,
              regions: c.available.map((r) => ({
                slug: r.slug,
                name: r.name,
                href: localePath(locale, `/${r.slug}`),
              })),
            }))}
            map={
              coverage.length > 1 ? (
                <CoverageMap
                  names={{ in: where, unit: units }}
                  regions={coverage.flatMap((c) => c.regions)}
                  locale={locale}
                  map={northAmerica}
                />
              ) : (
                coverage.map((c) => (
                  <CoverageMap
                    key={c.country.code}
                    names={c.names}
                    regions={c.regions}
                    locale={locale}
                    map={MAPS[c.country.code]}
                  />
                ))
              )
            }
            labels={{
              find: t.home.find,
              placeholder: t.home.findPlaceholder,
              noMatch: t.home.noMatch,
            }}
          />
          {soon.length > 0 && (
            <p className={`mt-4 text-sm ${muted}`}>
              {t.home.soonList(soon.map((r) => r.name).join(", "))}
            </p>
          )}
        </section>
      )}

      {business.length > 0 && (
        <section id="run" className="mt-14 scroll-mt-6" aria-labelledby="run-heading">
          <h2 id="run-heading" className="text-xl font-semibold">
            {t.home.run}
          </h2>
          <p className={`mt-1 text-sm ${muted}`}>{t.home.runIntro}</p>
          <TopicCards topics={business} locale={locale} />
        </section>
      )}

      {help.length > 0 && (
        <section id="help" className="mt-14 scroll-mt-6" aria-labelledby="help-heading">
          <h2 id="help-heading" className="text-xl font-semibold">
            {t.home.help}
          </h2>
          <p className={`mt-1 text-sm ${muted}`}>{t.home.helpIntro}</p>
          <TopicCards topics={help} locale={locale} />
        </section>
      )}

      <section className="mt-14" aria-labelledby="soon-heading">
        <h2 id="soon-heading" className="text-xl font-semibold">
          {t.home.soon}
        </h2>
        <p className={`mt-1 text-sm ${muted}`}>{t.home.soonIntro}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {t.home.upcoming.map((topic) => (
            <li
              key={topic.title}
              className="rounded-xl border border-dashed border-neutral-300 p-4 dark:border-neutral-700"
            >
              <span className="block font-medium">{topic.title}</span>
              <span className={`mt-1 block text-sm ${muted}`}>{topic.summary}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
