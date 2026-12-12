"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { AnimatePresence, motion } from "motion/react";
import { capabilities } from "@/content/site";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

// ---------------------------------------------------------------------------
// Geometry: 720 x 720 viewBox, hub at 360,360, ten functions at equal angles.
// ---------------------------------------------------------------------------
const C = 360;
const R_NODE = 232;
const R_HUB = 60;
const RINGS = [104, 168, R_NODE];

type Fn = { id: string; service: string; lines: [string, string]; short: string };

// Order follows the approved brief; names follow the site's approved service list.
const FUNCTIONS: Fn[] = [
  { id: "sales", service: "sales", lines: ["Sales", "Operations"], short: "Sales" },
  { id: "procurement", service: "procurement", lines: ["Procurement", "Operations"], short: "Procurement" },
  { id: "success", service: "customer-success", lines: ["Customer Success", "Operations"], short: "Cust. Success" },
  { id: "finance", service: "finance", lines: ["Finance", "Operations"], short: "Finance" },
  { id: "people", service: "people", lines: ["HR & Recruitment", "Operations"], short: "HR" },
  { id: "reporting", service: "reporting", lines: ["Executive Reporting", "& Decision Support"], short: "Exec. Reporting" },
  { id: "delivery", service: "delivery", lines: ["Service Delivery", "Operations"], short: "Delivery" },
  { id: "marketing", service: "marketing", lines: ["Marketing", "Operations"], short: "Marketing" },
  { id: "contracts", service: "contracts", lines: ["Contract Lifecycle", "Operations"], short: "Contracts" },
  { id: "data", service: "data", lines: ["Research & Data", "Operations"], short: "Data" },
];

const rad = (deg: number) => (deg * Math.PI) / 180;
const polar = (r: number, deg: number) => ({ x: C + r * Math.cos(rad(deg)), y: C + r * Math.sin(rad(deg)) });

const GEO = FUNCTIONS.map((f, i) => {
  const a = -90 + i * 36;
  const node = polar(R_NODE, a);
  // Curved Bézier from the node into the hub, with a gentle consistent sweep.
  const c1 = polar(R_NODE * 0.66, a + 9);
  const c2 = polar(R_NODE * 0.38, a + 19);
  const end = polar(R_HUB + 2, a + 24);
  const d = `M${node.x.toFixed(1)},${node.y.toFixed(1)} C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${end.x.toFixed(1)},${end.y.toFixed(1)}`;
  const cos = Math.cos(rad(a));
  const sin = Math.sin(rad(a));
  const anchor: "start" | "middle" | "end" = cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle";
  const label = polar(R_NODE + 22, a);
  // Two-line label offsets: above for top nodes, below for bottom nodes, centred otherwise.
  const ly = sin < -0.6 ? [-18, -3] : sin > 0.6 ? [14, 29] : [-4, 11];
  const name = `${f.lines[0]} ${f.lines[1]}`.replace(" & Decision", " & Decision");
  return { ...f, a, node, d, anchor, label, ly, name };
});

// Capability content comes from the final company deck (slides 6–9), via site.ts.
const capFor = (serviceId: string) => capabilities.find((c) => c.id === serviceId)!;
const nameFor = (serviceId: string) => capFor(serviceId).name;

const PARTICLES = 2;

export default function BusinessOperationsEcosystem() {
  const svgRef = useRef<SVGSVGElement>(null);
  const figRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  // Persistent motion can be paused by the visitor (WCAG 2.2.2); off-screen and hidden tabs pause too.
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const ambientRef = useRef<gsap.core.Animation[]>([]);
  const applyRun = useCallback(() => {
    const on = visibleRef.current && !pausedRef.current;
    ambientRef.current.forEach((t) => (on ? t.resume() : t.pause()));
  }, []);
  useEffect(() => {
    pausedRef.current = paused;
    applyRun();
  }, [paused, applyRun]);

  const active = hovered ?? selected;

  // --- Motion: entrance, particles, breathing hub, ambient rings, parallax ---
  // useGSAP (official React integration) scopes selectors to the SVG and reverts everything on unmount.
  useGSAP(
    () => {
    const svg = svgRef.current;
    const fig = figRef.current;
    if (!svg || !fig) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    {
      const paths = gsap.utils.toArray<SVGPathElement>(".eco-path", svg);
      if (reduced) {
        gsap.set(".eco-particle", { autoAlpha: 0 });
        return;
      }

      // Entrance: hub emerges, paths draw outward-in, nodes arrive in sequence.
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(".eco-hub", { scale: 0.7, autoAlpha: 0, svgOrigin: "360 360" });
      gsap.set(".eco-node-mark", { scale: 0, transformOrigin: "50% 50%" });
      gsap.set([".eco-label", ".eco-ring", ".eco-grid", ".eco-glow"], { autoAlpha: 0 });
      gsap.set(".eco-particle", { autoAlpha: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.25 });
      intro
        .to(".eco-grid", { autoAlpha: 1, duration: 1.2 }, 0)
        .to(".eco-ring", { autoAlpha: 1, duration: 1, stagger: 0.12 }, 0.1)
        .to(".eco-glow", { autoAlpha: 1, duration: 1.4 }, 0.2)
        .to(".eco-hub", { scale: 1, autoAlpha: 1, duration: 1 }, 0.25)
        .to(paths, {
          strokeDashoffset: 0,
          duration: 1.1,
          stagger: 0.06,
          ease: "power2.inOut",
          onComplete: () => gsap.set(paths, { clearProps: "strokeDasharray,strokeDashoffset" }),
        }, 0.55)
        .to(".eco-node-mark", { scale: 1, duration: 0.55, stagger: 0.06, ease: "back.out(2.2)" }, 0.7)
        .to(".eco-label", { autoAlpha: 1, duration: 0.6, stagger: 0.05 }, 0.9);

      // Particles travel from each function into the hub. 2.5–4.5s, staggered.
      const loops: gsap.core.Timeline[] = [];
      GEO.forEach((_, i) => {
        for (let k = 0; k < PARTICLES; k++) {
          const dot = svg.querySelector(`#eco-p-${i}-${k}`);
          if (!dot) continue;
          const dur = 2.5 + (((i * 37 + k * 53) % 100) / 100) * 2;
          const tl = gsap.timeline({ repeat: -1, delay: 1.8 + (i % 5) * 0.31 + k * (dur / 2) });
          tl.set(dot, { autoAlpha: 0 })
            .to(dot, { motionPath: { path: `#eco-path-${i}`, start: 0, end: 1 }, duration: dur, ease: "power1.in" }, 0)
            .to(dot, { autoAlpha: 1, duration: 0.35 }, 0)
            .to(dot, { autoAlpha: 0, duration: 0.35 }, dur - 0.35);
          loops.push(tl);
        }
      });

      // Hub breathes on a four-second cycle; inner technical ring turns very slowly.
      const breathe = gsap.to(".eco-hub-pulse", {
        scale: 1.06,
        opacity: 0.55,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        svgOrigin: "360 360",
      });
      const glow = gsap.to(".eco-glow", { scale: 1.08, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut", svgOrigin: "360 360", delay: 1.6 });
      const spin = gsap.to(".eco-ring-ticks", { rotation: 360, duration: 140, repeat: -1, ease: "none", svgOrigin: "360 360" });
      const spin2 = gsap.to(".eco-ring-mid", { rotation: -360, duration: 220, repeat: -1, ease: "none", svgOrigin: "360 360" });
      ambientRef.current = [breathe, glow, spin, spin2, ...loops];
      applyRun();

      // Pause everything when off screen or the tab is hidden.
      const io = new IntersectionObserver(([e]) => {
        visibleRef.current = e.isIntersecting && !document.hidden;
        applyRun();
      });
      io.observe(svg);
      const onVis = () => {
        visibleRef.current = !document.hidden;
        applyRun();
      };
      document.addEventListener("visibilitychange", onVis);

      // Subtle pointer parallax, max 8px, fine pointers only.
      let offMove = () => {};
      if (window.matchMedia("(pointer: fine)").matches) {
        const qx = gsap.quickTo(".eco-parallax", "x", { duration: 0.8, ease: "power3.out" });
        const qy = gsap.quickTo(".eco-parallax", "y", { duration: 0.8, ease: "power3.out" });
        const gx = gsap.quickTo(".eco-grid", "x", { duration: 1.2, ease: "power3.out" });
        const gy = gsap.quickTo(".eco-grid", "y", { duration: 1.2, ease: "power3.out" });
        const onMove = (ev: PointerEvent) => {
          const r = fig.getBoundingClientRect();
          const nx = (ev.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const ny = (ev.clientY - (r.top + r.height / 2)) / (r.height / 2);
          const cx = Math.max(-1, Math.min(1, nx));
          const cy = Math.max(-1, Math.min(1, ny));
          qx(cx * 8);
          qy(cy * 8);
          gx(cx * -4);
          gy(cy * -4);
        };
        const onLeave = () => {
          qx(0); qy(0); gx(0); gy(0);
        };
        fig.addEventListener("pointermove", onMove);
        fig.addEventListener("pointerleave", onLeave);
        offMove = () => {
          fig.removeEventListener("pointermove", onMove);
          fig.removeEventListener("pointerleave", onLeave);
        };
      }

      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        offMove();
      };
    }
    },
    { scope: svgRef, dependencies: [applyRun] }
  );

  // --- Selection and keyboard ---
  const select = useCallback((i: number | null) => setSelected((cur) => (cur === i ? null : i)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onNodeKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(i);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      nodeRefs.current[(i + 1) % GEO.length]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      nodeRefs.current[(i + GEO.length - 1) % GEO.length]?.focus();
    }
  };

  const sel = selected !== null ? GEO[selected] : null;

  return (
    <div className="eco" ref={figRef} data-active={active !== null ? "true" : "false"}>
      <svg
        ref={svgRef}
        className="eco-svg"
        viewBox="0 0 720 720"
        role="group"
        aria-label="Business operations ecosystem: ten business functions connected to ProVerv operations. Select a function to learn more."
      >
        <defs>
          <radialGradient id="eco-glow-g" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#244db6" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#244db6" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#244db6" stopOpacity="0" />
          </radialGradient>
          <pattern id="eco-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="9" cy="9" r="1" fill="#15151b" fillOpacity="0.1" />
          </pattern>
          <radialGradient id="eco-fade" cx="50%" cy="50%" r="50%">
            <stop offset="35%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="eco-mask">
            <rect width="720" height="720" fill="url(#eco-fade)" />
          </mask>
        </defs>

        <g className="eco-grid" aria-hidden="true">
          <rect x="-20" y="-20" width="760" height="760" fill="url(#eco-dots)" mask="url(#eco-mask)" />
        </g>

        <g className="eco-parallax">
          <circle className="eco-glow" cx={C} cy={C} r={190} fill="url(#eco-glow-g)" aria-hidden="true" />

          {/* Orbital rings */}
          <g aria-hidden="true">
            <circle className="eco-ring eco-ring-ticks" cx={C} cy={C} r={RINGS[0]} />
            <circle className="eco-ring eco-ring-mid" cx={C} cy={C} r={RINGS[1]} />
            <circle className="eco-ring eco-ring-outer" cx={C} cy={C} r={RINGS[2]} />
          </g>

          {/* Connections */}
          <g fill="none" aria-hidden="true">
            {GEO.map((g, i) => (
              <path
                key={g.id}
                id={`eco-path-${i}`}
                className={`eco-path${active === i ? " is-on" : ""}`}
                d={g.d}
              />
            ))}
          </g>

          {/* Particles */}
          <g aria-hidden="true">
            {GEO.map((g, i) =>
              Array.from({ length: PARTICLES }, (_, k) => (
                <g key={`${g.id}-${k}`} id={`eco-p-${i}-${k}`} className="eco-particle">
                  <circle className="eco-particle-halo" r={8} />
                  <circle className="eco-particle-core" r={3} />
                </g>
              ))
            )}
          </g>

          {/* Hub */}
          <g className="eco-hub" aria-hidden="true">
            <circle className="eco-hub-pulse" cx={C} cy={C} r={R_HUB + 10} />
            <circle className="eco-hub-disc" cx={C} cy={C} r={R_HUB} />
            <text className="eco-hub-t1" x={C} y={C - 2} textAnchor="middle">PROVERV</text>
            <text className="eco-hub-t2" x={C} y={C + 15} textAnchor="middle">OPERATIONS</text>
          </g>

          {/* Function nodes */}
          {GEO.map((g, i) => {
            const on = active === i;
            const isSel = selected === i;
            return (
              <g
                key={g.id}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className={`eco-node${on ? " is-on" : ""}${isSel ? " is-selected" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={isSel}
                aria-label={nameFor(g.service)}
                onPointerEnter={() => setHovered(i)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                onClick={() => select(i)}
                onKeyDown={(e) => onNodeKey(e, i)}
              >
                {/* generous invisible hit area */}
                <circle className="eco-hit" cx={g.node.x} cy={g.node.y} r={24} />
                <g className="eco-node-mark" transform={`translate(${g.node.x} ${g.node.y})`}>
                  <circle className="eco-node-halo" r={20} />
                  <circle className="eco-node-ring" r={11} />
                  <circle className="eco-node-core" r={4.5} />
                </g>
                <text className="eco-label eco-label-full" x={g.label.x} y={g.label.y} textAnchor={g.anchor}>
                  <tspan x={g.label.x} dy={g.ly[0]} className="eco-l1">{g.lines[0]}</tspan>
                  <tspan x={g.label.x} y={g.label.y + g.ly[1]} className="eco-l2">{g.lines[1]}</tspan>
                </text>
                <text className="eco-label eco-label-short" x={g.label.x} y={g.label.y + (g.ly[0] + g.ly[1]) / 2 + 4} textAnchor={g.anchor}>
                  {g.short}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <div className="eco-controls">
        <p className={`eco-hint${sel ? " is-hidden" : ""}`}>Select a function to explore</p>
        <button
          type="button"
          className="eco-pause"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
        >
          <span aria-hidden="true" className={`eco-pause-icon${paused ? " is-paused" : ""}`} />
          {paused ? "Play animation" : "Pause animation"}
        </button>
      </div>

      {/* Capability panel: opens from the hub */}
      <div className="eco-panel-slot" aria-live="polite">
        <AnimatePresence mode="wait">
          {sel ? (
            <motion.div
              key={sel.id}
              className="eco-panel"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eco-panel-k">{capFor(sel.service).num} / 10</p>
              <p className="eco-panel-t">{nameFor(sel.service)}</p>
              <p className="eco-panel-d">{capFor(sel.service).summary}</p>
              <p className="eco-panel-x">
                <span>Delivers</span> {capFor(sel.service).delivers}
              </p>
              <div className="eco-panel-a">
                <a href="#services" className="link">Explore our functions</a>
                <button type="button" className="eco-close" onClick={() => setSelected(null)} aria-label="Close function details">
                  Close
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
