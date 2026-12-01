"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { AtlasGraph } from "@/lib/graph/knowledge";

export default function Atlas({
  graph,
  initial,
}: {
  graph: AtlasGraph;
  initial?: string;
}) {
  const focusParam = useSearchParams()?.get("focus");
  const initialNode = graph.nodes.find((n) => n.id === (focusParam === undefined ? initial : focusParam));
  const selected = initialNode?.id ?? graph.nodes[0]?.id;
  const local = Boolean(initialNode);
  const [filter, setFilter] = useState("");
  const [active, setActive] = useState<string>();
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();
  const current = graph.nodes.find((n) => n.id === selected);
  const neighbors = (id: string) =>
    graph.edges.flatMap((e) =>
      e.source === id ? [e.target] : e.target === id ? [e.source] : [],
    );
  const adjacent = current ? neighbors(current.id) : [];
  const visible = local
    ? graph.nodes.filter((n) => n.id === selected || adjacent.includes(n.id))
    : graph.nodes;
  const nodes = visible.map((n) => {
    if (!local) return n;
    if (n.id === selected) return { ...n, x: 470, y: 310 };
    const angle = (2 * Math.PI * adjacent.indexOf(n.id)) / adjacent.length;
    return {
      ...n,
      x: 470 + 280 * Math.cos(angle),
      y: 310 + 195 * Math.sin(angle),
    };
  });
  const positions = new Map(nodes.map((n) => [n.id, n]));
  const distances = new Map<string, number>();
  if (active) {
    distances.set(active, 0);
    for (const [id, depth] of distances) {
      if (depth >= 2) continue;
      for (const other of neighbors(id))
        if (!distances.has(other)) distances.set(other, depth + 1);
    }
  }
  function resetView() {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }
  function focus(id: string) {
    if (new URLSearchParams(location.search).get("focus") !== id)
      window.history.pushState(
        null,
        "",
        "/atlas?focus=" + encodeURIComponent(id),
      );
    setFilter("");
    setActive(undefined);
    resetView();
  }
  return (
    <main className="atlas-shell">
      <header className="atlas-heading">
        <div>
          <p className="lab-kicker">Digital Laboratory</p>
          <h1>Atlas</h1>
        </div>
        <p>Choose a node to explore its neighborhood.</p>
      </header>
      <div className="atlas-layout">
        <section className="atlas-map" aria-label="Knowledge graph">
          <div className="atlas-toolbar">
            <button
              aria-pressed={!local}
              onClick={() => {
                if (location.search)
                  window.history.pushState(null, "", "/atlas");
                resetView();
              }}
            >
              Overview
            </button>
            <button
              disabled={!current}
              aria-pressed={local}
              onClick={() => {
                if (selected) focus(selected);
              }}
            >
              Neighborhood
            </button>
            <button
              aria-label="Zoom out"
              onClick={() => setScale((s) => Math.max(0.65, s - 0.25))}
            >
              −
            </button>
            <button
              aria-label="Zoom in"
              onClick={() => setScale((s) => Math.min(3, s + 0.25))}
            >
              +
            </button>
            <button onClick={resetView}>Reset view</button>
          </div>
          <svg
            viewBox="0 0 940 620"
            aria-label="Select a knowledge entry"
            onPointerDown={(e) => {
              if ((e.target as Element).closest('[role="button"]')) return;
              drag.current = { x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              const unit = 1 / (e.currentTarget.getScreenCTM()?.a || 1);
              const dx = (e.clientX - drag.current.x) * unit,
                dy = (e.clientY - drag.current.y) * unit;
              drag.current = { x: e.clientX, y: e.clientY };
              setOffset((p) => ({ x: p.x + dx, y: p.y + dy }));
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          >
            <g
              transform={`translate(${470 + offset.x} ${310 + offset.y}) scale(${scale}) translate(-470 -310)`}
            >
              {graph.edges.map((e) => {
                const a = positions.get(e.source),
                  b = positions.get(e.target);
                if (!a || !b) return null;
                const da = distances.get(a.id) ?? Infinity,
                  db = distances.get(b.id) ?? Infinity;
                const level = Math.min(da, db),
                  start = da <= db ? a : b,
                  end = da <= db ? b : a;
                return (
                  <g key={e.id}>
                    <motion.line
                      initial={false}
                      animate={{ x1: a.x, y1: a.y, x2: b.x, y2: b.y }}
                      transition={{
                        duration: reduced ? 0 : 0.45,
                        ease: "easeInOut",
                      }}
                      stroke="#b8cbd0"
                    />
                    {level < 2 && da !== db && !reduced && (
                      <motion.line
                        key={active}
                        x1={start.x}
                        y1={start.y}
                        x2={end.x}
                        y2={end.y}
                        stroke="#0f7ea8"
                        strokeWidth={3 - level}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                          pathLength: 1,
                          opacity: [0, 1 / (level + 1), 0],
                        }}
                        transition={{ duration: 0.8, delay: level * 0.45 }}
                      />
                    )}
                  </g>
                );
              })}
              {nodes.map((n) => (
                <motion.g
                  initial={false}
                  animate={{ x: n.x, y: n.y }}
                  transition={{
                    duration: reduced ? 0 : 0.45,
                    ease: "easeInOut",
                  }}
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-label={n.label}
                  onClick={() => focus(n.id)}
                  onKeyDown={(e) => {
                    if (["Enter", " "].includes(e.key)) {
                      e.preventDefault();
                      focus(n.id);
                    }
                  }}
                  onFocus={() => setActive(n.id)}
                  onBlur={() => setActive(undefined)}
                  onMouseEnter={() => setActive(n.id)}
                  onMouseLeave={() => setActive(undefined)}
                >
                  {n.id === selected && (
                    <circle
                      className="focus-orbit"
                      cx={0}
                      cy={0}
                      r={n.radius + 22}
                    />
                  )}
                  <circle
                    cx={0}
                    cy={0}
                    r={n.radius + 10}
                    fill={selected === n.id ? "#0f7ea820" : "transparent"}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={n.radius}
                    fill={selected === n.id ? "#10485b" : "#2684a1"}
                  />
                  {(local || n.id === selected || distances.has(n.id)) && (
                    <text x={0} y={n.radius + 18} textAnchor="middle">
                      {n.label}
                    </text>
                  )}
                </motion.g>
              ))}
            </g>
          </svg>
        </section>
        <aside className="atlas-card">
          <label>
            Find an entry
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Title or topic"
            />
          </label>
          {filter.trim() && (
            <ul>
              {graph.nodes
                .filter((n) =>
                  (n.label + " " + n.summary)
                    .toLowerCase()
                    .includes(filter.trim().toLowerCase()),
                )
                .map((n) => (
                  <li key={n.id}>
                    <button onClick={() => focus(n.id)}>{n.label}</button>
                  </li>
                ))}
              {!graph.nodes.some((n) =>
                (n.label + " " + n.summary)
                  .toLowerCase()
                  .includes(filter.trim().toLowerCase()),
              ) && <li>No matching entry</li>}
            </ul>
          )}
          {current && (
            <>
              <p className="lab-kicker">{current.type}</p>
              <h2>{current.label}</h2>
              <p>{current.summary}</p>
              <Link className="lab-action" href={current.href}>
                Read full page
              </Link>
              {adjacent.length > 0 && (
                <>
                  <h3>Connected entries</h3>
                  <ul>
                    {graph.nodes
                      .filter((n) => adjacent.includes(n.id))
                      .map((n) => (
                        <li key={n.id}>
                          <button onClick={() => focus(n.id)}>{n.label}</button>
                        </li>
                      ))}
                  </ul>
                </>
              )}
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
