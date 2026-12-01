import { z } from "zod";

const text = z.string();
const list = z.array(text).default([]);
const key = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const month = text.regex(/^\d{4}(-(0[1-9]|1[0-2])(-\d{2})?)?$/);
export const moduleSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("text"),
    heading: text.optional(),
    body: text.min(1),
  }),
  z.object({
    type: z.literal("quote"),
    body: text.min(1),
    attribution: text.optional(),
  }),
  z.object({
    type: z.literal("image"),
    src: text.regex(/^\/uploads\//),
    alt: text.min(1),
    caption: text.optional(),
  }),
  z.object({
    type: z.literal("link"),
    label: text.min(1),
    url: z.url({ protocol: /^https?$/ }),
  }),
]);

const dates = { startDate: month.optional(), endDate: month.optional() };
const details = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("project"),
    technologies: list,
    status: z.enum(["planned", "ongoing", "completed"]).optional(),
    ...dates,
  }),
  z.object({
    type: z.literal("research"),
    methods: list,
    datasets: list,
    laboratory: text.optional(),
    ...dates,
  }),
  z.object({
    type: z.literal("article"),
    date: month,
    readingTime: text.default(""),
    published: z.boolean().optional(),
  }),
  z.object({ type: z.literal("collection") }),
  z.object({
    type: z.literal("skill"),
    level: z
      .enum(["beginner", "intermediate", "advanced", "expert"])
      .optional(),
    category: z
      .enum([
        "language",
        "framework",
        "library",
        "tool",
        "database",
        "machine-learning",
      ])
      .optional(),
  }),
  z.object({
    type: z.literal("timeline"),
    start: month,
    end: month.optional(),
    location: text.optional(),
    category: z.enum([
      "education",
      "research",
      "experience",
      "project",
      "award",
      "volunteering",
    ]),
  }),
]);

const translation = z.object({
  title: text.optional(),
  shortDescription: text.optional(),
  description: text.optional(),
  modules: z.array(moduleSchema).optional(),
  tags: z.array(text).optional(),
});
export const entrySchema = z
  .object({
    translations: z
      .object({ fr: translation.optional(), "zh-CN": translation.optional() })
      .optional(),
    id: key,
    slug: key,
    title: text.min(1),
    shortDescription: text.min(1),
    description: text.default(""),
    repository: text
      .regex(/^https:\/\/github\.com\/[a-zA-Z0-9-]+\/[a-zA-Z0-9._-]+\/?$/)
      .optional(),
    tags: list,
    related: list,
    featured: z.boolean().optional(),
    modules: z.array(moduleSchema).default([]),
    details,
  })
  .transform(({ details, ...common }) => ({ ...common, ...details }));
