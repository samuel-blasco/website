import Link from "next/link";
import { getKnowledgeObjects, getObjectUrl } from "@/lib/content";
import { sections } from "@/lib/content/sections";
import { localized } from "@/lib/language/entries";
import { copy, type Language } from "@/lib/language/copy";
export default function Directory({
  lang,
  only,
}: {
  lang: Language;
  only?: string;
}) {
  const t = copy[lang],
    entries = getKnowledgeObjects().map((o) => localized(o, lang));
  return (
    <div id="index" className="lab-directory">
      <header>
        <p className="lab-kicker">{t.lab}</p>
        <h2 className="directory-title">
          {only ? t[sections.find((s) => s.type === only)!.type] : t.index}
        </h2>
      </header>
      {!only && (
        <nav aria-label={t.index}>
          {sections.map((s) => (
            <a key={s.type} href={"#" + s.type}>
              {t[s.type]}
            </a>
          ))}
        </nav>
      )}
      {sections
        .filter((s) => !only || s.type === only)
        .map((s) => (
          <section key={s.type} id={s.type}>
            <h2>
              <Link href={s.href}>{t[s.type]}</Link>
            </h2>
            <ul>
              {entries
                .filter((o) => o.type === s.type)
                .sort((a, b) =>
                  a.type === "timeline" && b.type === "timeline"
                    ? b.start.localeCompare(a.start)
                    : a.title.localeCompare(b.title, lang),
                )
                .map((o) => (
                  <li key={o.id}>
                    <Link href={getObjectUrl(o)}>{o.title}</Link>
                    <span>
                      {o.type === "timeline" ? o.start + " · " : ""}
                      {o.shortDescription}
                    </span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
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
