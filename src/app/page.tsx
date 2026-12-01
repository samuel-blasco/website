import Atlas from "@/components/graph/Atlas";
import Directory from "@/components/knowledge/Directory";
import { buildKnowledgeGraph } from "@/lib/graph/knowledge";
import { language } from "@/lib/language/server";
export default async function Home() {
  const lang = await language();
  return (
    <main>
      <Atlas graph={buildKnowledgeGraph(lang)} lang={lang} hero />
      <Directory lang={lang} />
    </main>
  );
}
