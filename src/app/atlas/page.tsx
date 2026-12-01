import Atlas from "@/components/graph/Atlas";
import { buildKnowledgeGraph } from "@/lib/graph/knowledge";
import { language } from "@/lib/language/server";
export default async function AtlasPage() {
  const lang = await language();
  return (
    <main>
      <Atlas graph={buildKnowledgeGraph(lang)} lang={lang} />
    </main>
  );
}
