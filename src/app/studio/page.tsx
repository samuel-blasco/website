import { redirect } from "next/navigation";

export default function StudioPage() {
  const branch = process.env.VERCEL_GIT_COMMIT_REF || "main";
  redirect(
    `https://app.pagescms.org/github/samuel-blasco/website/${encodeURIComponent(branch)}/collection/entries`,
  );
}
