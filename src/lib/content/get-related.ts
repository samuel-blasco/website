import type { KnowledgeObject } from "@/types";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getRelated(object: KnowledgeObject) {
  return getKnowledgeObjects().filter(
    (other) =>
      other.id !== object.id &&
      (object.related.includes(other.id) || other.related.includes(object.id)),
  );
}
