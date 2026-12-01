import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { entrySchema } from "./entry";

export const getKnowledgeObjects = cache(() => {
  const directory = path.join(process.cwd(), "src/content/entries");
  const ids = new Set<string>();
  const routes = new Set<string>();
  return readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => {
      const data = JSON.parse(readFileSync(path.join(directory, name), "utf8"));
      const result = entrySchema.safeParse(data);
      if (!result.success) throw new Error(name + ": " + result.error.message);
      const object = result.data;
      const route = object.type + "/" + object.slug;
      if (ids.has(object.id) || routes.has(route))
        throw new Error("Duplicate entry: " + name);
      ids.add(object.id);
      routes.add(route);
      return object;
    });
});
