import { copy } from "@/lib/language/copy";
import { language } from "@/lib/language/server";
export default async function StudioPage() {
  const t = copy[await language()];
  return (
    <main className="studio lab-directory">
      <p className="lab-kicker">Pages CMS</p>
      <h1>{t.studio}</h1>
      <p>{t.guide}</p>
      <p>{t.compose}</p>
      <a
        className="lab-action"
        href="https://app.pagescms.org/github/samuel-blasco/website/main/collection/entries"
      >
        {t.editor}
      </a>
    </main>
  );
}
