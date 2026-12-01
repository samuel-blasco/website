import { TimelineEvent } from "@/types/timeline";
import { getKnowledgeObjects } from "./get-knowledge-objects";

export function getTimeline(): TimelineEvent[] {
  return getKnowledgeObjects().filter(object => object.type === "timeline");
}