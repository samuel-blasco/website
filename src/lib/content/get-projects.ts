import { Project } from "@/types/project";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getProjects(): Project[] {
  return getKnowledgeObjects().filter(object => object.type === "project");
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}