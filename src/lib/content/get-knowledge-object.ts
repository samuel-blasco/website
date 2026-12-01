import type { KnowledgeObject } from "@/types";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getKnowledgeObject(slug: string, type: KnowledgeObject["type"]) {
  return getKnowledgeObjects().find(
    (object) => object.slug === slug && object.type === type
  );
}