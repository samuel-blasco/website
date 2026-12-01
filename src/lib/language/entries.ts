import type { getKnowledgeObjects } from "@/lib/content";
import type { Language } from "./copy";
export type Entry = ReturnType<typeof getKnowledgeObjects>[number];
export function localized(entry: Entry, lang: Language): Entry {
  const t = lang === "en" ? undefined : entry.translations?.[lang];
  return {
    ...entry,
    title: t?.title || entry.title,
    shortDescription: t?.shortDescription || entry.shortDescription,
    description: t?.description || entry.description,
    tags: t?.tags ?? entry.tags,
    modules: t?.modules ?? entry.modules,
  };
}
