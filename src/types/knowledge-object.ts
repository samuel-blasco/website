import type { z } from "zod";
import type { moduleSchema } from "@/lib/content/entry";

export interface KnowledgeObject {
  id: string;

  slug: string;

  type:
    | "project"
    | "research"
    | "article"
    | "collection"
    | "timeline"
    | "skill";

  title: string;

  shortDescription: string;

  description: string;

  modules?: z.infer<typeof moduleSchema>[];

  tags: string[];

  related: string[];

  featured?: boolean;

  cover?: string;

  createdAt?: string;
  updatedAt?: string;
}