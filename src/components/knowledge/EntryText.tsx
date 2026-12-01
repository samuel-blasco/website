import Image from "next/image";
import type { Entry } from "@/lib/language/entries";
import { copy, type Language } from "@/lib/language/copy";
import { term } from "@/lib/language/terms";
function metadata(entry: Entry) {
  switch (entry.type) {
    case "timeline":
      return [
        entry.category,
        [entry.start, entry.end].filter(Boolean).join(" – "),
        entry.location,
      ];
    case "research":
      return [
        entry.laboratory,
        entry.startDate,
        entry.endDate,
        ...entry.methods,
        ...entry.datasets,
      ];
    case "project":
      return [
        entry.status,
        entry.startDate,
        entry.endDate,
        ...entry.technologies,
      ];
    case "article":
      return [entry.date, entry.readingTime];
    case "skill":
      return [entry.category, entry.level];
    default:
      return [];
  }
}

export function EntryDetails({
  object,
  lang,
}: {
  object: Entry;
  lang: Language;
}) {
  const t = copy[lang];
  return (
    <>
      {" "}
      <p className="entry-meta">
        {metadata(object)
          .filter((v): v is string => Boolean(v))
          .map((v) => term(v, lang))
          .join(" · ")}
      </p>
      {object.repository && (
        <a className="entry-link repository-link" href={object.repository}>
          {t.repo} · {new URL(object.repository).pathname.slice(1)}
        </a>
      )}
    </>
  );
}
export function EntryText({ object }: { object: Entry }) {
  return (
    <article>
      {object.description
        .trim()
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      {object.modules.map((block, i) => {
        switch (block.type) {
          case "text":
            return (
              <section key={i}>
                {block.heading && <h2>{block.heading}</h2>}
                <p>{block.body}</p>
              </section>
            );
          case "quote":
            return (
              <blockquote key={i}>
                {block.body}
                {block.attribution && <cite>{block.attribution}</cite>}
              </blockquote>
            );
          case "image":
            return (
              <figure key={i}>
                <Image
                  unoptimized
                  src={block.src}
                  width={1000}
                  height={650}
                  alt={block.alt}
                />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
          case "link":
            return (
              <p key={i}>
                <a className="entry-link" href={block.url}>
                  {block.label}
                </a>
              </p>
            );
        }
      })}
      <ul className="entry-tags">
        {object.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}
