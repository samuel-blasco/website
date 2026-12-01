import Atlas from "@/components/graph/Atlas";
import { buildKnowledgeGraph } from "@/lib/graph/knowledge";

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ focus?: string }>;
}) {
  const { focus } = await searchParams;
  return <Atlas graph={buildKnowledgeGraph()} initial={focus} />;
}
