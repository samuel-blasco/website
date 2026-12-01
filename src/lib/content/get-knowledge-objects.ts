import { cache } from "react";
import { entrySchema } from "./entry";

import { entryFiles } from "./entry-files";

export const getKnowledgeObjects = cache(() => {
  const ids = new Set<string>();
  const routes = new Set<string>();
  const names: string[] = entryFiles.keys();
  return names
    .sort()
    .map((name) => {
      const data = entryFiles(name);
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
