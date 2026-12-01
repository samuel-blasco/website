import { language } from "@/lib/language/server";
import { localized } from "@/lib/language/entries";
import { copy } from "@/lib/language/copy";
import { EntryDetails, EntryText } from "./EntryText";
import ReturnToAtlas from "./ReturnToAtlas";
import type { getKnowledgeObjects } from "@/lib/content";
import KnowledgeRelated from "./KnowledgeRelated";

type Entry = ReturnType<typeof getKnowledgeObjects>[number];

export default async function KnowledgePage({
  object: source,
}: {
  object: Entry;
}) {
  const lang = await language(),
    object = localized(source, lang),
    t = copy[lang];
  return (
    <main className="entry-shell">
      <ReturnToAtlas id={object.id} lang={lang} />
      <header>
        <p className="lab-kicker">{t[object.type]}</p>
        <h1>{object.title}</h1>
        <p className="entry-summary">{object.shortDescription}</p>
        <EntryDetails object={object} lang={lang} />
      </header>
      <div className="entry-layout">
        <EntryText object={object} />
        <KnowledgeRelated lang={lang} object={object} />
      </div>
    </main>
  );
}
