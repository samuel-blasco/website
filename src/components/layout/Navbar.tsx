"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { copy, type Language } from "@/lib/language/copy";

export default function Navbar({
  entries,
  lang,
}: {
  entries: { id: string; href: string }[];
  lang: Language;
}) {
  const path = usePathname(),
    params = useSearchParams(),
    atlas = path === "/atlas";
  const current = entries.find((e) =>
    atlas ? e.id === params.get("focus") : e.href === path,
  );
  const t = copy[lang];
  return (
    <header
      className={
        "space-nav " + (path === "/" || atlas ? "on-space" : "on-paper")
      }
    >
      {path !== "/" && (
        <Link className="space-brand" href="/">
          Samuel Blasco
        </Link>
      )}
      <nav aria-label={t.lab}>
        <Link href={atlas && current ? current.href : "/#index"}>
          {t.index}
        </Link>
        <Link
          href={
            current
              ? "/atlas?focus=" +
                encodeURIComponent(current.id) +
                (params.get("view") === "2d" ? "&view=2d" : "")
              : "/atlas"
          }
        >
          {t.atlas}
        </Link>
      </nav>
      <select
        aria-label={t.locale}
        value={lang}
        onChange={(e) => {
          document.cookie =
            "lab-language=" +
            e.target.value +
            "; Path=/; Max-Age=31536000; SameSite=Lax";
          window.location.reload();
        }}
      >
        <option value="fr">FR · Français</option>
        <option value="en">EN · English</option>
        <option value="zh-CN">简体中文</option>
      </select>
    </header>
  );
}
