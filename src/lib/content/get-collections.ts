import { Collection } from "@/types/collection";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getCollections(): Collection[] {
  return getKnowledgeObjects().filter(object => object.type === "collection");
}

export function getFeaturedCollections(): Collection[] {
  return getCollections().filter(
    (collection) => collection.featured
  );
}