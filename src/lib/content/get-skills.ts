import { Skill } from "@/types/skill";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getSkills(): Skill[] {
  return getKnowledgeObjects().filter(object => object.type === "skill");
}

export function getFeaturedSkills(): Skill[] {
  return getSkills().filter((skill) => skill.featured);
}