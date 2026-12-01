import { cookies } from "next/headers";
import type { Language } from "./copy";
export async function language(): Promise<Language> {
  const value = (await cookies()).get("lab-language")?.value;
  return value === "en" || value === "zh-CN" ? value : "fr";
}
