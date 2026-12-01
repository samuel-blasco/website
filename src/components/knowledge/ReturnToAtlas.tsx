"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Language } from "@/lib/language/copy";
import { readerCopy } from "@/lib/language/reader";
export default function ReturnToAtlas({
  id,
  lang,
}: {
  id: string;
  lang: Language;
}) {
  const flat = useSearchParams().get("view") === "2d";
  return (
    <Link
      className="return-atlas"
      href={"/atlas?focus=" + encodeURIComponent(id) + (flat ? "&view=2d" : "")}
    >
      ← {readerCopy[lang].back}
    </Link>
  );
}
