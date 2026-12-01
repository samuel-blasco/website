import { notFound } from "next/navigation";

import KnowledgePage from "@/components/knowledge/KnowledgePage";

import { getKnowledgeObject } from "@/lib/content";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CollectionPage({
  params,
}: Props) {
  const { slug } = await params;

  const object = getKnowledgeObject(slug, "collection");

  if (!object || object.type !== "collection") {
    notFound();
  }

  return <KnowledgePage object={object} />;
}