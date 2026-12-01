import { localized } from "@/lib/language/entries";
import type { Language } from "@/lib/language/copy";
import { getKnowledgeObjects, getObjectUrl } from "../content";
import type { GraphEdge } from "./types";

export function buildKnowledgeGraph(lang: Language = "en") {
  const objects = getKnowledgeObjects().map((o) => localized(o, lang));
  const ids = new Set(objects.map((object) => object.id));
  const edges = new Map<string, GraphEdge>();
  for (const object of objects) {
    for (const neighbor of object.related) {
      if (!ids.has(neighbor) || neighbor === object.id) continue;
      const [source, target] = [object.id, neighbor].sort();
      const id = source + ":" + target;
      edges.set(id, { id, source, target, weight: 1 });
    }
  }
  const groups = [...new Set(objects.map((object) => object.type))];
  const nodes = objects.map((object) => {
    const group = objects.filter((other) => other.type === object.type);
    const center = (2 * Math.PI * groups.indexOf(object.type)) / groups.length;
    const index = group.indexOf(object);
    const angle = index * 2.4;
    const distance = 90 * Math.sqrt((index + 0.5) / group.length);
    return {
      id: object.id,
      objectId: object.id,
      type: object.type,
      label: object.title,
      summary: object.shortDescription,
      href: getObjectUrl(object),
      x: 470 + 285 * Math.cos(center) + distance * Math.cos(angle),
      y: 310 + 175 * Math.sin(center) + distance * Math.sin(angle),
      radius: 5 + Math.min(7, object.related.length),
      vx: 0,
      vy: 0,
      visible: true,
      highlighted: false,
    };
  });
  return { nodes, edges: [...edges.values()] };
}
export type AtlasGraph = ReturnType<typeof buildKnowledgeGraph>;
