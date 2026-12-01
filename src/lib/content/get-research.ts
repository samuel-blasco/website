import { Research } from "@/types/research";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getResearch(): Research[] {
  return getKnowledgeObjects().filter(object => object.type === "research");
}

export function getFeaturedResearch(): Research[] {
  return getResearch().filter((item) => item.featured);
}