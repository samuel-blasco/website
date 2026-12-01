import { getKnowledgeObjects } from "@/lib/content";
import { localized } from "@/lib/language/entries";
import { EntryText, EntryDetails } from "@/components/knowledge/EntryText";
import Atlas from "@/components/graph/Atlas";
import { buildKnowledgeGraph } from "@/lib/graph/knowledge";
import { language } from "@/lib/language/server";
export default async function AtlasPage() {
  const lang = await language();
  const readers = Object.fromEntries(
    getKnowledgeObjects().map((source) => {
      const object = localized(source, lang);
      return [
        object.id,
        <>
          <EntryDetails object={object} lang={lang} />
          <EntryText object={object} />
        </>,
      ];
    }),
  );
  return (
    <main>
      <Atlas graph={buildKnowledgeGraph(lang)} lang={lang} readers={readers} />
    </main>
  );
}
