import { Article } from "@/types/article";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getArticles(): Article[] {
  return getKnowledgeObjects().filter(object => object.type === "article");
}

export function getFeaturedArticles(): Article[] {
  return getArticles().filter((article) => article.featured);
}