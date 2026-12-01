import { getKnowledgeObjects, getObjectUrl } from "@/lib/content";
import { localized } from "@/lib/language/entries";
import type { Language } from "@/lib/language/copy";
import BackgroundGraph from "@/components/graph/BackgroundGraph";
import DirectoryBrowser from "./DirectoryBrowser";

export default function Directory({
  lang,
  only,
}: {
  lang: Language;
  only?: string;
}) {
  const entries = getKnowledgeObjects().map((source) => {
    const o = localized(source, lang);
    const event = o.type === "timeline" ? o : undefined;
    return {
      id: o.id,
      type: o.type,
      title: o.title,
      summary: o.shortDescription,
      href: getObjectUrl(o),
      tags: o.tags,
      start: event?.start,
      end: event?.end,
      location: event?.location,
      category: event?.category,
    };
  });
  return (
    <div id="index" className="paper-index">
      <BackgroundGraph />
      <DirectoryBrowser entries={entries} lang={lang} only={only} />
    </div>
  );
}
