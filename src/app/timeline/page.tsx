import Link from "next/link";
import Timeline from "@/components/sections/Timeline";
import { getTimelineByYear } from "@/lib/content";

export default function TimelinePage() {
  return (
    <main>
      <Link className="lab-home" href="/">
        Samuel Blasco / Digital Laboratory
      </Link>
      <Timeline timeline={getTimelineByYear()} />
    </main>
  );
}
