"use client";
import { useState } from "react";
import Link from "next/link";
import { sections } from "@/lib/content/sections";
import { copy, type Language } from "@/lib/language/copy";
import { term } from "@/lib/language/terms";
import { readerCopy } from "@/lib/language/reader";

type Card = {
  id: string;
  type: (typeof sections)[number]["type"];
  title: string;
  summary: string;
  href: string;
  tags: string[];
  start?: string;
  end?: string;
  location?: string;
  category?: string;
};
function stamp(value: string, lang: Language) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month: month ? "short" : undefined,
    day: day ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, (month || 1) - 1, day || 1)));
}
function Timeline({ events, lang }: { events: Card[]; lang: Language }) {
  const years = new Map<string, Card[]>();
  for (const e of [...events].sort((a, b) =>
    (b.start ?? "").localeCompare(a.start ?? ""),
  )) {
    const year = e.start!.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), e]);
  }
  return (
    <div className="cv-track">
      {[...years].map(([year, items]) => (
        <div key={year} className="cv-year">
          <h4>{year}</h4>
          <ol>
            {items.map((e) => (
              <li key={e.id}>
                <p className="cv-period">
                  <time dateTime={e.start}>{stamp(e.start!, lang)}</time>
                  {e.end !== e.start && (
                    <>
                      {" "}
                      —{" "}
                      {e.end ? (
                        <time dateTime={e.end}>{stamp(e.end, lang)}</time>
                      ) : (
                        readerCopy[lang].present
                      )}
                    </>
                  )}
                </p>
                <Link href={e.href}>{e.title}</Link>
                <p>{e.summary}</p>
                <small>
                  {[e.category && term(e.category, lang), e.location]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

export default function DirectoryBrowser({
  entries,
  lang,
  only,
}: {
  entries: Card[];
  lang: Language;
  only?: string;
}) {
  const t = copy[lang],
    r = readerCopy[lang],
    [query, setQuery] = useState("");
  const groups = sections.filter((s) => !only || s.type === only);
  const normalize = (text: string) =>
    text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase(lang);
  const needle = normalize(query.trim());
  const visible = entries.filter(
    (e) =>
      (!only || e.type === only) &&
      normalize(
        [e.title, e.summary, ...e.tags, e.start, e.location].join(" "),
      ).includes(needle),
  );
  return (
    <div className="catalog-inner">
      <header className="catalog-heading">
        <div>
          <p className="lab-kicker">{t.lab}</p>
          <h2>{only ? t[groups[0].type] : t.index}</h2>
        </div>
        <button
          className="help-trigger"
          aria-label={r.help}
          popoverTarget="directory-help"
        >
          ?
        </button>
        <div id="directory-help" popover="auto" className="help-card">
          <h3>{r.help}</h3>
          <p>{r.hint}</p>
          <button popoverTarget="directory-help" popoverTargetAction="hide">
            {t.close}
          </button>
        </div>
      </header>
      <div className="catalog-controls">
        <label>
          {r.search}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {!only && (
          <nav aria-label={t.index}>
            {groups
              .filter((s) => visible.some((e) => e.type === s.type))
              .map((s) => (
                <a key={s.type} href={"#" + s.type}>
                  {t[s.type]}
                </a>
              ))}
          </nav>
        )}
      </div>
      {!visible.length && (
        <p role="status">
          {r.noMatches} <button onClick={() => setQuery("")}>{r.clear}</button>
        </p>
      )}
      {groups.map((s) => {
        const items = visible.filter((e) => e.type === s.type);
        if (!items.length) return null;
        return (
          <section
            key={s.type}
            id={s.type}
            className={"catalog-section group-" + s.type}
          >
            <h3>
              <Link href={s.href}>{t[s.type]}</Link>
            </h3>
            {s.type === "timeline" ? (
              <Timeline events={items} lang={lang} />
            ) : (
              <div className="index-cards">
                {items
                  .sort((a, b) => a.title.localeCompare(b.title, lang))
                  .map((e) => (
                    <article key={e.id} className="index-card">
                      <h4>
                        <Link href={e.href}>{e.title}</Link>
                      </h4>
                      <p>{e.summary}</p>
                      <Link
                        className="card-node"
                        href={"/atlas?focus=" + encodeURIComponent(e.id)}
                        aria-label={r.related + " · " + e.title}
                      >
                        {r.related} ↗
                      </Link>
                    </article>
                  ))}
              </div>
            )}
          </section>
        );
      })}
      <footer className="directory-footer">
        <Link href="/studio">{t.studio}</Link>
        <a href="mailto:samuel.blasco@universite-paris-saclay.fr">
          {t.contact}
        </a>
        <a href="https://github.com/samuel-blasco">GitHub · samuel-blasco</a>
        <a href="https://github.com/SSSSRobin">GitHub · SSSSRobin</a>
      </footer>
    </div>
  );
}
