import Link from "next/link";
import { buildKnowledgeGraph } from "@/lib/graph/knowledge";
import { sections } from "@/lib/content/sections";

export default function Home() {
  const graph = buildKnowledgeGraph();
  const positions = new Map(graph.nodes.map((node) => [node.id, node]));
  return (
    <main className="landing">
      <header className="intro">
        <p className="lab-kicker">Samuel Blasco · Digital Laboratory</p>
        <h1>
          Research, code
          <br />
          <em>& fabrication.</em>
        </h1>
        <p>
          I’m Samuel. I use computational methods to study society, build
          personal AI tools and experiment with digital knitting.
        </p>
      </header>
      <div className="entrances">
        <Link href="/library" className="entrance catalogue">
          <div className="index-sample" aria-hidden="true">
            {sections.slice(0, 3).map((s) => (
              <div key={s.type}>
                <span>{s.title}</span>
                <i />
                <small>
                  {String(
                    graph.nodes.filter((n) => n.type === s.type).length,
                  ).padStart(2, "0")}
                </small>
              </div>
            ))}
          </div>
          <div className="entrance-copy">
            <h2>Browse the index</h2>
            <p>Read the laboratory by subject and follow its timeline.</p>
          </div>
        </Link>
        <Link href="/atlas" className="entrance constellation">
          <svg
            viewBox="90 45 770 525"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {graph.edges.map((e) => {
              const a = positions.get(e.source)!,
                b = positions.get(e.target)!;
              return <line key={e.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
            })}
            {graph.nodes.map((n) => (
              <circle key={n.id} cx={n.x} cy={n.y} r={n.radius} />
            ))}
          </svg>
          <div className="entrance-copy">
            <h2>Explore the Atlas</h2>
            <p>Move through the same entries by following their connections.</p>
          </div>
        </Link>
      </div>
      <footer>
        <a href="mailto:samuel.blasco@universite-paris-saclay.fr">Contact</a>
        <a href="https://github.com/samuel-blasco">Professional GitHub</a>
        <a href="https://github.com/SSSSRobin">Personal GitHub</a>
        <Link href="/studio">Editorial studio</Link>
      </footer>
    </main>
  );
}
