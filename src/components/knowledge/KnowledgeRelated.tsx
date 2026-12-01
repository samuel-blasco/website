import { localized } from "@/lib/language/entries";
import { copy, type Language } from "@/lib/language/copy";
import Link from "next/link";
import { getObjectUrl, getRelated } from "@/lib/content";
import type { KnowledgeObject } from "@/types";

export default function KnowledgeRelated({
  object,
  lang = "en",
}: {
  lang?: Language;
  object: KnowledgeObject;
}) {
  const others = getRelated(object).map((o) => localized(o, lang));
  return (
    <aside className="entry-connections">
      <Link className="lab-action" href={"/atlas?focus=" + object.id}>
        {copy[lang].enter}
      </Link>
      {others.length > 0 && (
        <>
          <h2>{copy[lang].connections}</h2>
          <ul>
            {others.map((other) => (
              <li key={other.id}>
                <Link href={getObjectUrl(other)}>{other.title}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}
