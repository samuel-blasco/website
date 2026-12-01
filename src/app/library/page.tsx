import Link from "next/link";
import { getKnowledgeObjects, getObjectUrl } from "@/lib/content";
import { sections } from "@/lib/content/sections";

export default function IndexPage() {
  const objects = getKnowledgeObjects();
  return (
    <main className="lab-directory">
      <header>
        <p className="lab-kicker">Digital Laboratory</p>
        <h1>The index</h1>
      </header>
      <nav aria-label="Sections">
        {sections.map((s) => (
          <a key={s.type} href={"#" + s.type}>
            {s.title}
          </a>
        ))}
      </nav>
      {sections.map((s) => (
        <section key={s.type} id={s.type}>
          <h2>
            <Link href={s.href}>{s.title}</Link>
          </h2>
          <ul>
            {objects
              .filter((o) => o.type === s.type)
              .sort((a, b) =>
                a.type === "timeline" && b.type === "timeline"
                  ? b.start.localeCompare(a.start)
                  : a.title.localeCompare(b.title),
              )
              .map((o) => (
                <li key={o.id}>
                  <Link href={getObjectUrl(o)}>{o.title}</Link>
                  <span>
                    {o.type === "timeline" ? o.start : o.shortDescription}
                  </span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
