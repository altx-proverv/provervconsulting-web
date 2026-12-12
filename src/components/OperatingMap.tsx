"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);

// The client's business as a network: ten functions, work flowing between them,
// and the handoffs where cost leaks out (red).
type Node = { id: string; label: string; x: number; y: number; anchor?: "start" | "end" | "middle"; dy?: number };

export const MAP_NODES: Node[] = [
  { id: "marketing", label: "Marketing", x: 110, y: 170, anchor: "middle", dy: -22 },
  { id: "sales", label: "Sales", x: 320, y: 96, anchor: "middle", dy: -22 },
  { id: "success", label: "Customer Success", x: 560, y: 150, anchor: "middle", dy: -22 },
  { id: "delivery", label: "Service Delivery", x: 790, y: 260, anchor: "end", dy: -22 },
  { id: "contracts", label: "Contracts", x: 430, y: 310, anchor: "middle", dy: 34 },
  { id: "people", label: "HR & Recruitment", x: 170, y: 420, anchor: "start", dy: 34 },
  { id: "finance", label: "Finance", x: 680, y: 450, anchor: "middle", dy: 34 },
  { id: "reporting", label: "Executive Reporting", x: 430, y: 560, anchor: "middle", dy: 34 },
  { id: "procurement", label: "Procurement", x: 820, y: 600, anchor: "end", dy: 34 },
  { id: "data", label: "Research & Data", x: 150, y: 640, anchor: "start", dy: 34 },
];

type Edge = { from: string; to: string; bend: number; leak?: string; lx?: number; ly?: number; la?: "start" | "middle" | "end" };

export const MAP_EDGES: Edge[] = [
  { from: "marketing", to: "sales", bend: -0.18, leak: "Leads wait for follow-up", lx: -14, ly: -16, la: "end" },
  { from: "sales", to: "success", bend: -0.12 },
  { from: "sales", to: "contracts", bend: 0.16 },
  { from: "contracts", to: "success", bend: -0.14 },
  { from: "success", to: "delivery", bend: -0.16, leak: "Handoff delay", lx: 14, ly: -10, la: "start" },
  { from: "delivery", to: "finance", bend: 0.14, leak: "Late invoicing", lx: 14, ly: 5, la: "start" },
  { from: "contracts", to: "finance", bend: -0.12 },
  { from: "procurement", to: "finance", bend: 0.18 },
  { from: "delivery", to: "procurement", bend: -0.22 },
  { from: "people", to: "contracts", bend: -0.14 },
  { from: "people", to: "reporting", bend: 0.16 },
  { from: "finance", to: "reporting", bend: 0.14 },
  { from: "data", to: "reporting", bend: -0.16, leak: "Data re-keyed by hand", lx: -12, ly: -14, la: "end" },
  { from: "marketing", to: "people", bend: 0.2 },
  { from: "data", to: "marketing", bend: 0.24 },
];

const byId = Object.fromEntries(MAP_NODES.map((n) => [n.id, n]));

export function edgeGeometry(e: Edge) {
  const a = byId[e.from];
  const b = byId[e.to];
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  // control point pushed perpendicular to the edge
  const cx = mx - dy * e.bend;
  const cy = my + dx * e.bend;
  // midpoint of the quadratic curve
  const px = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
  const py = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
  return { d: `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}`, mid: { x: px, y: py } };
}

const PARTICLES_PER_EDGE = 2;

export default function OperatingMap() {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = root.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const edges = gsap.utils.toArray<SVGPathElement>(".om-edge", svg);
      const nodes = gsap.utils.toArray<SVGGElement>(".om-node", svg);
      const leaks = gsap.utils.toArray<SVGGElement>(".om-leak", svg);
      const labels = gsap.utils.toArray<SVGElement>(".om-label", svg);

      if (reduced) {
        gsap.set(".om-particle", { autoAlpha: 0 });
        return;
      }

      // 1. One orchestrated entrance: the map draws itself.
      edges.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(nodes, { scale: 0, transformOrigin: "50% 50%" });
      gsap.set([...labels, ...leaks], { autoAlpha: 0 });
      gsap.set(".om-particle", { autoAlpha: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
      intro
        .to(nodes, { scale: 1, duration: 0.6, stagger: 0.06, ease: "back.out(2)" }, 0.2)
        .to(labels, { autoAlpha: 1, duration: 0.5, stagger: 0.04 }, 0.5)
        .to(edges, { strokeDashoffset: 0, duration: 1.1, stagger: 0.05, onComplete: () => { gsap.set(edges, { clearProps: "strokeDasharray,strokeDashoffset" }); } }, 0.45)
        .to(leaks, { autoAlpha: 1, duration: 0.5, stagger: 0.15 }, 1.6);

      // 2. Work flows continuously. On leaking edges, work stalls, turns red and drops out.
      const loops: gsap.core.Timeline[] = [];
      MAP_EDGES.forEach((e, ei) => {
        for (let k = 0; k < PARTICLES_PER_EDGE; k++) {
          const dot = svg.querySelector<SVGCircleElement>(`#om-p-${ei}-${k}`);
          if (!dot) continue;
          const path = `#om-e-${ei}`;
          const dur = 3.2 + ((ei * 7 + k * 3) % 5) * 0.35;
          const tl = gsap.timeline({ repeat: -1, delay: 1.8 + k * (dur / PARTICLES_PER_EDGE) + (ei % 4) * 0.25, paused: false });
          tl.set(dot, { autoAlpha: 0, attr: { cy: 0 }, fill: "var(--blue)" });
          if (e.leak && k === 0) {
            tl.to(dot, { autoAlpha: 1, duration: 0.25 }, 0)
              .to(dot, { motionPath: { path, start: 0, end: 0.5 }, duration: dur * 0.5, ease: "none" }, 0)
              .to(dot, { fill: "var(--red)", duration: 0.25 })
              .to(dot, { duration: 0.6 }) // stalls at the handoff
              .to(dot, { attr: { cy: 46 }, autoAlpha: 0, duration: 0.9, ease: "power2.in" })
              .to({}, { duration: 0.4 });
          } else {
            tl.to(dot, { autoAlpha: 1, duration: 0.3 }, 0)
              .to(dot, { motionPath: { path, start: 0, end: 1 }, duration: dur, ease: "none" }, 0)
              .to(dot, { autoAlpha: 0, duration: 0.3 }, dur - 0.3);
          }
          loops.push(tl);
        }
      });

      // Leak markers breathe.
      gsap.to(".om-pulse", {
        attr: { r: 22 },
        opacity: 0,
        duration: 1.8,
        repeat: -1,
        ease: "power1.out",
        stagger: { each: 0.45, repeat: -1 },
      });

      // 3. Save battery: pause the loops when the map is off screen or the tab is hidden.
      const setRunning = (on: boolean) => {
        loops.forEach((t) => (on ? t.resume() : t.pause()));
      };
      const io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0 });
      io.observe(svg);
      const onVis = () => setRunning(!document.hidden);
      document.addEventListener("visibilitychange", onVis);
      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
      };
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={root}
      className="om"
      viewBox="30 50 850 650"
      role="img"
      aria-labelledby="om-title om-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="om-title">How work flows through a business</title>
      <desc id="om-desc">
        Ten business functions connected by the work that moves between them. At four handoffs work stalls and cost
        leaks out: leads waiting for follow-up, a delay between customer success and delivery, late invoicing, and data
        re-keyed by hand.
      </desc>

      <g className="om-edges" fill="none">
        {MAP_EDGES.map((e, i) => (
          <path key={i} id={`om-e-${i}`} className={`om-edge${e.leak ? " is-leak" : ""}`} d={edgeGeometry(e).d} />
        ))}
      </g>

      <g className="om-particles">
        {MAP_EDGES.map((_, i) =>
          Array.from({ length: PARTICLES_PER_EDGE }, (_, k) => (
            <circle key={`${i}-${k}`} id={`om-p-${i}-${k}`} className="om-particle" r={4} cx={0} cy={0} />
          ))
        )}
      </g>

      <g className="om-leaks">
        {MAP_EDGES.filter((e) => e.leak).map((e) => {
          const { mid } = edgeGeometry(e);
          return (
            <g key={e.leak} className="om-leak" transform={`translate(${mid.x} ${mid.y})`}>
              <circle className="om-pulse" r={7} />
              <circle className="om-leak-dot" r={5} />
              <text className="om-leak-text" x={e.lx ?? 12} y={e.ly ?? -10} textAnchor={e.la ?? "start"}>
                {e.leak}
              </text>
            </g>
          );
        })}
      </g>

      <g className="om-nodes">
        {MAP_NODES.map((n) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <g className="om-node">
              <circle className="om-node-ring" r={13} />
              <circle className="om-node-core" r={5} />
            </g>
            <text className="om-label" textAnchor={n.anchor} x={n.anchor === "start" ? -13 : n.anchor === "end" ? 13 : 0} y={n.dy}>
              {n.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
