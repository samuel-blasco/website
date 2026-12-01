"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function Navbar({
  entries,
}: {
  entries: { id: string; href: string }[];
}) {
  const path = usePathname();
  const focus = useSearchParams().get("focus");
  const inAtlas = path === "/atlas";
  const entry = entries.find((item) =>
    inAtlas ? item.id === focus : item.href === path,
  );
  const indexHref = inAtlas && entry ? entry.href : "/library";
  const atlasHref = entry
    ? "/atlas?focus=" + encodeURIComponent(entry.id)
    : "/atlas";
  return (
    <header className="lab-mast">
      <Link href="/" className="lab-brand">
        Samuel Blasco<span>Digital Laboratory</span>
      </Link>
      <nav aria-label="Exploration mode">
        <Link
          aria-current={
            !inAtlas && path !== "/" && path !== "/studio" ? "page" : undefined
          }
          href={indexHref}
        >
          Index
        </Link>
        <Link aria-current={inAtlas ? "page" : undefined} href={atlasHref}>
          Atlas
        </Link>
      </nav>
    </header>
  );
}
