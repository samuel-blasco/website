import Directory from "@/components/knowledge/Directory";
import { language } from "@/lib/language/server";
export default async function Page() {
  return (
    <main>
      <Directory lang={await language()} only="collection" />
    </main>
  );
}
