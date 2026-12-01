import { notFound } from "next/navigation";

import KnowledgePage from "@/components/knowledge/KnowledgePage";

import { getKnowledgeObject } from "@/lib/content";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function EventPage({
  params,
}: Props) {
  const { slug } = await params;

  const object = getKnowledgeObject(slug, "timeline");

  if (!object || object.type !== "timeline") {
    notFound();
  }

  return <KnowledgePage object={object} />;
}