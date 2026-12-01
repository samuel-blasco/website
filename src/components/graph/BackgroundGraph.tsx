import { buildKnowledgeGraph } from "@/lib/graph/knowledge";

export default function BackgroundGraph() {
  const { nodes, edges } = buildKnowledgeGraph();
  const positions = new Map(nodes.map((node) => [node.id, node]));
  return (
    <svg
      className="lab-background"
      viewBox="0 0 940 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {edges.map((edge, index) => {
        const a = positions.get(edge.source)!;
        const b = positions.get(edge.target)!;
        return (
          <g key={edge.id}>
            <line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="currentColor"
              strokeWidth=".65"
            />
            <line
              className="lab-pulse"
              pathLength={1}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              style={{ animationDelay: (index % 17) * -0.73 + "s" }}
            />
          </g>
        );
      })}
      {nodes.map((node) => (
        <circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r={node.radius / 2}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
