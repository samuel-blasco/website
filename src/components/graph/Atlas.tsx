"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { readerCopy } from "@/lib/language/reader";
import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import type { AtlasGraph } from "@/lib/graph/knowledge";
import { initialCamera, project, sphere, type Point } from "@/lib/graph/space";
import { copy, type Language } from "@/lib/language/copy";

type Drag = {
  node?: string;
  startX: number;
  startY: number;
  lastX: number;
  lastY: number;
  moved: boolean;
};
type Shift = { x: number; y: number };
const colors = {
  project: "#b4e8cc",
  research: "#eec69e",
  collection: "#81c9dd",
  skill: "#eedc94",
  timeline: "#a3b9df",
  article: "#d5b3cf",
};

export default function Atlas({
  graph,
  lang,
  hero = false,
  readers,
}: {
  graph: AtlasGraph;
  lang: Language;
  hero?: boolean;
  readers?: Record<string, ReactNode>;
}) {
  const t = copy[lang],
    router = useRouter(),
    params = useSearchParams(),
    reduced = useReducedMotion();
  const selected = hero ? null : params.get("focus"),
    three = hero || params.get("view") !== "2d";
  const current = graph.nodes.find((n) => n.id === selected);
  const [camera, setCamera] = useState(initialCamera),
    [hover, setHover] = useState<string | null>(null);
  const [query, search] = useState(""),
    [panel, setPanel] = useState(true);
  const [beat, setBeat] = useState({ id: "", time: 0 }),
    [shifts, setShifts] = useState<Record<string, Shift>>({});
  const svg = useRef<SVGSVGElement>(null),
    drag = useRef<Drag | null>(null),
    skip = useRef(false);
  const release = useRef(0);
  useEffect(() => () => cancelAnimationFrame(release.current), []);
  useEffect(() => {
    if (!hero || reduced || hover) return;
    let frame = 0,
      last = 0;
    function drift(now: number) {
      if (now - last > 50) {
        const dt = Math.min(now - last, 80);
        last = now;
        setCamera((c) => ({ ...c, yaw: c.yaw + dt * 0.00007 }));
      }
      frame = requestAnimationFrame(drift);
    }
    frame = requestAnimationFrame(drift);
    return () => cancelAnimationFrame(frame);
  }, [hero, reduced, hover]);
  const adjacency = useMemo(() => {
    const map = new Map(graph.nodes.map((n) => [n.id, [] as string[]]));
    for (const e of graph.edges) {
      map.get(e.source)?.push(e.target);
      map.get(e.target)?.push(e.source);
    }
    return map;
  }, [graph]);
  const adjacent = adjacency.get(current?.id ?? "") ?? [];
  function url(id: string | null, depth = three) {
    const q = new URLSearchParams();
    if (id) q.set("focus", id);
    if (!depth) q.set("view", "2d");
    return "/atlas" + (q.size ? "?" + q : "");
  }
  function navigate(id: string | null, depth = three) {
    const path = url(id, depth);
    if (hero) {
      router.push(path);
      return;
    }
    if (location.pathname + location.search !== path)
      history.pushState(null, "", path);
    setCamera(initialCamera);
    search("");
    setPanel(true);
    setHover(null);
    if (id) pulse(id);
  }
  function pulse(id: string) {
    setBeat({ id, time: performance.now() });
  }
  const levels = useMemo(() => {
    const d = new Map<string, number>();
    if (beat.id) d.set(beat.id, 0);
    for (const [id, level] of d) {
      if (level >= 2) continue;
      for (const n of adjacency.get(id) ?? [])
        if (!d.has(n)) d.set(n, level + 1);
    }
    return d;
  }, [beat, adjacency]);
  const items = graph.nodes
    .map((node, i) => {
      let p: Point = sphere(i, graph.nodes.length);
      if (!three) p = { x: node.x - 470, y: node.y - 310, z: 0 };
      const j = adjacent.indexOf(node.id);
      if (current) {
        if (node.id === current.id) p = { x: 0, y: 0, z: 100 };
        else if (j >= 0) {
          const a = (2 * Math.PI * j) / adjacent.length - Math.PI / 2;
          p = {
            x: 155 * Math.cos(a),
            y: 135 * Math.sin(a),
            z: 95 + 42 * Math.sin(2 * a),
          };
        } else p = { x: p.x * 1.15, y: p.y * 1.15, z: p.z * 0.4 - 175 };
      }
      const v = project(p, camera, three),
        shift = shifts[node.id];
      return {
        ...node,
        ...v,
        x: v.x + (shift?.x ?? 0),
        y: v.y + (shift?.y ?? 0),
        near: j >= 0,
        primary: current?.id === node.id,
      };
    })
    .sort((a, b) => a.z - b.z);
  const byId = new Map(items.map((n) => [n.id, n]));
  function relax() {
    function tick() {
      setShifts((old) =>
        Object.fromEntries(
          Object.entries(old).map(([id, p]) => [
            id,
            { x: p.x * 0.82, y: p.y * 0.82 },
          ]),
        ),
      );
    }
    let frames = 0;
    function frame() {
      tick();
      if (++frames < 32) release.current = requestAnimationFrame(frame);
      else setShifts({});
    }
    cancelAnimationFrame(release.current);
    if (reduced) setShifts({});
    else release.current = requestAnimationFrame(frame);
  }
  const activate = (id: string) => {
    if (!skip.current) navigate(id);
  };
  const reset = () => {
    setCamera(initialCamera);
    setShifts({});
  };
  return (
    <div className={hero ? "space hero-space" : "space atlas-space"}>
      <svg
        ref={svg}
        className="universe"
        viewBox="-360 -270 720 540"
        role="group"
        aria-label={t.atlas}
        onPointerDown={(e) => {
          skip.current = false;
          if (hero) return;
          const node =
            (e.target as Element)
              .closest("[data-node]")
              ?.getAttribute("data-node") ?? undefined;
          cancelAnimationFrame(release.current);
          drag.current = {
            node,
            startX: e.clientX,
            startY: e.clientY,
            lastX: e.clientX,
            lastY: e.clientY,
            moved: false,
          };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (
            !d.moved &&
            Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 4
          )
            return;
          if (!d.moved) e.currentTarget.setPointerCapture(e.pointerId);
          d.moved = true;
          skip.current = true;
          const k = 1 / (svg.current?.getScreenCTM()?.a || 1);
          const dx = (e.clientX - d.lastX) * k,
            dy = (e.clientY - d.lastY) * k;
          d.lastX = e.clientX;
          d.lastY = e.clientY;
          if (d.node) {
            const id = d.node;
            setShifts((old) => {
              const next = { ...old };
              for (const n of [id, ...(adjacency.get(id) ?? [])]) {
                const gain = n === id ? 1 : 0.24;
                next[n] = {
                  x: (old[n]?.x ?? 0) + dx * gain,
                  y: (old[n]?.y ?? 0) + dy * gain,
                };
              }
              return next;
            });
          } else
            setCamera((c) =>
              three
                ? {
                    ...c,
                    yaw: c.yaw + dx * 0.008,
                    pitch: Math.max(-1.5, Math.min(1.5, c.pitch - dy * 0.008)),
                  }
                : { ...c, dx: c.dx + dx, dy: c.dy + dy },
            );
        }}
        onPointerUp={() => {
          if (drag.current?.moved) relax();
          drag.current = null;
        }}
        onPointerLeave={() => {
          if (!drag.current?.moved) drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
          relax();
        }}
        onClick={(e) => {
          if (hero && !(e.target as Element).closest("[data-node]"))
            navigate(null);
        }}
      >
        <defs>
          <radialGradient id="aura">
            <stop stopColor="#a1f2de" stopOpacity=".45" />
            <stop offset="1" stopColor="#83dbda" stopOpacity="0" />
          </radialGradient>
        </defs>
        {graph.edges.map((e) => {
          const a = byId.get(e.source)!,
            b = byId.get(e.target)!;
          const da = levels.get(a.id) ?? Infinity,
            db = levels.get(b.id) ?? Infinity,
            level = Math.min(da, db);
          const start = da < db ? a : b,
            end = da < db ? b : a;
          return (
            <g key={e.id} pointerEvents="none">
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={a.primary || b.primary ? "#a8dccb" : "#6aa8b7"}
                strokeOpacity={
                  a.primary || b.primary ? 0.8 : current ? 0.16 : 0.34
                }
                strokeWidth={0.45 + (a.k + b.k) * 0.22}
              />
              {level < 2 && da !== db && !reduced && (
                <line
                  className="firing"
                  key={beat.time}
                  pathLength="1"
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  style={{
                    animationDelay: level * 0.34 + "s",
                    strokeWidth: level === 0 ? 2.8 : 1.6,
                  }}
                />
              )}
            </g>
          );
        })}
        {items.map((n) => {
          const r = (n.primary ? 12 : n.near ? 8 : 4.5) * n.k;
          const label =
            n.primary || n.id === hover || n.near || (!current && n.k > 1.19);
          return (
            <g
              key={n.id}
              data-node={n.id}
              transform={`translate(${n.x} ${n.y})`}
              role="button"
              aria-label={n.label}
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                activate(n.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate(n.id);
                }
              }}
              onFocus={() => {
                setHover(n.id);
                pulse(n.id);
              }}
              onBlur={() => setHover(null)}
              onMouseEnter={() => {
                if (!drag.current) {
                  setHover(n.id);
                  pulse(n.id);
                }
              }}
              onMouseLeave={() => setHover(null)}
            >
              <circle
                r={Math.max(14, r * 3.6)}
                fill="url(#aura)"
                opacity={n.primary || n.near ? 1 : 0.5}
              />
              {n.primary && (
                <circle
                  r={r + 6}
                  fill="none"
                  stroke="#bfdabd"
                  strokeDasharray="2 4"
                />
              )}
              <circle
                r={r}
                fill={colors[n.type]}
                opacity={current && !n.near && !n.primary ? 0.35 : 0.98}
              />
              {label && (
                <text y={r + 13} textAnchor="middle">
                  {n.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {hero ? (
        <>
          <Link href="/atlas" className="hero-hit" aria-label={t.enter} />
          <div className="arrival">
            <h1>Samuel Blasco</h1>
            <p>{t.intro}</p>
          </div>
          <a className="descend" href="#index">
            {t.scroll} ↓
          </a>
        </>
      ) : (
        <>
          <div className="space-tools">
            <div className="mode-pair">
              {[true, false].map((depth) => (
                <button
                  key={String(depth)}
                  aria-pressed={three === depth}
                  onClick={() => navigate(selected, depth)}
                >
                  {depth ? "3D" : "2D"}
                </button>
              ))}
            </div>
            <button
              aria-label={t.zoomIn}
              onClick={() =>
                setCamera((c) => ({ ...c, zoom: Math.min(2.4, c.zoom + 0.2) }))
              }
            >
              ＋
            </button>
            <button
              aria-label={t.zoomOut}
              onClick={() =>
                setCamera((c) => ({ ...c, zoom: Math.max(0.5, c.zoom - 0.2) }))
              }
            >
              −
            </button>
            <button onClick={reset}>{t.reset}</button>
            {current && <button onClick={() => navigate(null)}>{t.all}</button>}
          </div>
          <aside
            className={"space-sheet" + (current && panel ? " reader-open" : "")}
            aria-label={current?.label ?? t.atlas}
          >
            <button
              className="sheet-title"
              onClick={() => setPanel(!panel)}
              aria-expanded={panel}
            >
              {current?.label ?? t.atlas}
              <span aria-hidden="true">{panel ? "−" : "+"}</span>
            </button>
            {panel && (
              <div key={current?.id} className="sheet-body">
                {current && (
                  <div className="overlay-page">
                    <div className="reader-bar">
                      <small>{t[current.type]}</small>
                      <Link
                        className="reader-expand"
                        href={
                          current.href +
                          (three ? "?from=atlas" : "?from=atlas&view=2d")
                        }
                      >
                        {readerCopy[lang].expand} ↗
                      </Link>
                    </div>
                    <p className="reader-summary">{current.summary}</p>
                    {readers?.[current.id]}
                  </div>
                )}
                <label>
                  {t.find}
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                </label>
                {current && !query && <small>{t.connections}</small>}
                <ul>
                  {graph.nodes
                    .filter((n) =>
                      query
                        ? (n.label + " " + n.summary)
                            .toLocaleLowerCase()
                            .includes(query.toLocaleLowerCase())
                        : current
                          ? adjacent.includes(n.id)
                          : true,
                    )
                    .map((n) => (
                      <li key={n.id}>
                        <button onClick={() => navigate(n.id)}>
                          {n.label}
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </aside>
          <p className="orbit-hint">{three ? t.drag : t.flat}</p>
        </>
      )}
    </div>
  );
}
