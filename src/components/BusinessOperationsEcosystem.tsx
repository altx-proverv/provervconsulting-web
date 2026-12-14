"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { AnimatePresence, motion } from "motion/react";
import { capabilities } from "@/content/site";
import { ICONS } from "./ecosystem/icons";
import {
  VB,
  CX,
  CY,
  ISO,
  RING,
  TILE,
  HUB,
  diamondPath,
  extrusionPath,
  onRing,
  arcPath,
  ellipsePath,
  streamPath,
  crystalFaces,
} from "./ecosystem/geometry";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

// Display labels for the ten consulting areas (names and order from the final deck).
const LABELS: Record<string, { l1: string; l2: string; short: string }> = {
  sales: { l1: "Sales", l2: "Operations", short: "Sales" },
  procurement: { l1: "Procurement", l2: "Operations", short: "Procurement" },
  "customer-success": { l1: "Customer Success", l2: "Operations", short: "Success" },
  finance: { l1: "Finance", l2: "Operations", short: "Finance" },
  people: { l1: "HR & Recruitment", l2: "Operations", short: "HR" },
  reporting: { l1: "Executive Reporting", l2: "& Decision Support", short: "Reporting" },
  delivery: { l1: "Service Delivery", l2: "Operations", short: "Delivery" },
  marketing: { l1: "Marketing", l2: "Operations", short: "Marketing" },
  contracts: { l1: "Contract Lifecycle", l2: "Operations", short: "Contracts" },
  data: { l1: "Research & Data", l2: "Operations", short: "Data" },
};

const PARTICLES = 4;
const HUB_TOP = HUB.ground - (HUB.slabs.length - 1) * HUB.step; // top face of the glass slab
const HUB_CENTER = { x: CX, y: HUB.ground + 6 };

const MODS = capabilities.map((cap, i) => {
  const angle = -108 + i * 36;
  const top = onRing(RING.rx, RING.ry, angle);
  const footprint = { x: top.x, y: top.y + TILE.slab + TILE.base };
  const stream = streamPath(footprint, HUB_CENTER, i % 2 === 0 ? 0.12 : -0.12);
  return { cap, i, angle, top, stream, label: LABELS[cap.id] };
});
const BACK = MODS.filter((m) => m.top.y < CY).sort((a, b) => a.top.y - b.top.y);
const FRONT = MODS.filter((m) => m.top.y >= CY).sort((a, b) => a.top.y - b.top.y);

// Static background geometry (computed once).
const GRID_LINES = (() => {
  const out: string[] = [];
  const s = 46;
  for (let k = -24; k <= 24; k++) {
    const b = CY + k * s;
    // two families of iso lines: slope +ISO and -ISO through (CX, b)
    out.push(`M${CX - 700},${b - 700 * ISO} L${CX + 700},${b + 700 * ISO}`);
    out.push(`M${CX - 700},${b + 700 * ISO} L${CX + 700},${b - 700 * ISO}`);
  }
  return out.join(" ");
})();

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = i * 5;
  const major = i % 6 === 0;
  const p0 = onRing(458, 292, a);
  const p1 = onRing(major ? 472 : 465, major ? 301 : 297, a);
  return `M${p0.x.toFixed(1)},${p0.y.toFixed(1)} L${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
}).join(" ");

const PLATES = [
  { x: 96, y: 140, w: 120, o: 0.55 },
  { x: 906, y: 128, w: 132, o: 0.5 },
  { x: 84, y: 612, w: 128, o: 0.45 },
  { x: 920, y: 600, w: 116, o: 0.5 },
];

const TRACES = [
  "M150,170 L214,207 L262,179",
  "M846,160 L790,192 L742,165",
  "M140,580 L208,541 L258,570",
  "M860,570 L796,533 L748,561",
  "M40,372 L110,372 L140,355",
  "M960,372 L890,372 L860,355",
];

// Small floating data cubes for foreground/background depth.
const CUBES = [
  { x: 214, y: 112, s: 11, d: 0 },
  { x: 792, y: 96, s: 9, d: 1.2 },
  { x: 58, y: 300, s: 10, d: 0.6 },
  { x: 950, y: 528, s: 12, d: 1.8 },
  { x: 300, y: 650, s: 9, d: 2.4 },
  { x: 712, y: 662, s: 10, d: 0.9 },
];
const cubePaths = (s: number) => {
  const h = s * ISO;
  return {
    top: `M0,${-h} L${s},0 L0,${h} L${-s},0 Z`,
    left: `M${-s},0 L0,${h} L0,${h + s} L${-s},${s} Z`,
    right: `M${s},0 L0,${h} L0,${h + s} L${s},${s} Z`,
  };
};

const CRYSTAL = crystalFaces(CX, HUB_TOP, HUB.crystal.r, HUB.crystal.height, HUB.crystal.apex);
const CRYSTAL_MID = HUB_TOP - HUB.crystal.height * 0.55;

export default function BusinessOperationsEcosystem() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const modRefs = useRef<(SVGGElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [spot, setSpot] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [scopeOpen, setScopeOpen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);

  // Run-state for all persistent motion: visitor pause, off-screen and hidden tab all stop it.
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const ambientRef = useRef<gsap.core.Animation[]>([]);
  const applyRun = useCallback(() => {
    const on = visibleRef.current && !pausedRef.current;
    ambientRef.current.forEach((t) => (on ? t.resume() : t.pause()));
    rootRef.current?.setAttribute("data-running", on ? "true" : "false");
  }, []);
  useEffect(() => {
    pausedRef.current = paused;
    applyRun();
  }, [paused, applyRun]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const set = () => setCompact(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Ambient spotlight: when nobody is interacting, one stream at a time lights up.
  const spotOn = !reduced && !paused && hovered === null && selected === null;
  useEffect(() => {
    if (!spotOn) return;
    let k = 0;
    const id = window.setInterval(() => {
      if (!visibleRef.current) return;
      setSpot(MODS[(k * 3) % MODS.length].i);
      k++;
    }, 2600);
    return () => window.clearInterval(id);
  }, [spotOn]);

  useGSAP(
    () => {
      const svg = svgRef.current;
      const root = rootRef.current;
      if (!svg || !root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".boe-particle", { autoAlpha: 0 });
        root.setAttribute("data-running", "false");
        return;
      }

      // ---- Entrance: environment, platform, crystal, streams, modules ----
      const drawn = gsap.utils.toArray<SVGPathElement>(".boe-ch, .boe-core", svg);
      drawn.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(".boe-flow", { autoAlpha: 0 });
      gsap.set(".boe-particle", { autoAlpha: 0 });
      gsap.set(".boe-bg", { autoAlpha: 0 });
      gsap.set(".boe-orbit", { autoAlpha: 0, scale: 0.94, svgOrigin: `${CX} ${CY}` });
      gsap.set(".boe-slab", { autoAlpha: 0, y: 26 });
      gsap.set(".boe-crystal", { autoAlpha: 0, y: -34 });
      gsap.set(".boe-mod-in", { autoAlpha: 0, y: 22 });
      gsap.set(".boe-hub-ring", { autoAlpha: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.15 });
      tl.to(".boe-bg", { autoAlpha: 1, duration: 1.1 }, 0)
        .to(".boe-orbit", { autoAlpha: 1, scale: 1, duration: 1.3, stagger: 0.08 }, 0.1)
        .to(".boe-slab", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.35)
        .to(".boe-crystal", { autoAlpha: 1, y: 0, duration: 1.1, ease: "power2.out" }, 0.7)
        .to(".boe-hub-ring", { autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 1.0)
        .to(".boe-mod-in", { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "back.out(1.6)" }, 0.8)
        .to(drawn, {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.03,
          ease: "power2.inOut",
          onComplete: () => gsap.set(drawn, { clearProps: "strokeDasharray,strokeDashoffset" }),
        }, 1.1)
        .to(".boe-flow", { autoAlpha: 1, duration: 0.8 }, 2.1);

      // ---- Data particles travel from each module into the core (2.5–4.5s, staggered) ----
      const loops: gsap.core.Animation[] = [];
      MODS.forEach((m) => {
        for (let k = 0; k < PARTICLES; k++) {
          const el = svg.querySelector(`#boe-pt-${m.i}-${k}`);
          if (!el) continue;
          const dur = 2.5 + (((m.i * 41 + k * 29) % 100) / 100) * 2; // 2.5–4.5s
          const p = gsap.timeline({ repeat: -1, delay: 2 + (m.i % 5) * 0.27 + k * (dur / PARTICLES) });
          p.set(el, { autoAlpha: 0 })
            .to(el, { motionPath: { path: `#boe-s-${m.i}`, start: 0, end: 1 }, duration: dur, ease: "power1.inOut" }, 0)
            .to(el, { autoAlpha: 1, duration: 0.4 }, 0)
            .to(el, { autoAlpha: 0, duration: 0.45 }, dur - 0.45);
          loops.push(p);
        }
      });

      // ---- Insights travel back out from the core; each area flashes as one arrives ----
      gsap.set(".boe-out", { autoAlpha: 0 });
      const outward = gsap.timeline({ repeat: -1, delay: 2.6 });
      const order = [0, 5, 2, 7, 4, 9, 1, 6, 3, 8];
      order.forEach((i, n) => {
        const at = n * 1.1;
        outward
          .set(`#boe-out-${i}`, { autoAlpha: 0 }, at)
          .to(`#boe-out-${i}`, { motionPath: { path: `#boe-s-${i}`, start: 1, end: 0 }, duration: 1.6, ease: "power2.inOut" }, at)
          .to(`#boe-out-${i}`, { autoAlpha: 1, duration: 0.25 }, at)
          .to(`#boe-out-${i}`, { autoAlpha: 0, duration: 0.3 }, at + 1.35)
          .fromTo(`#boe-ping-${i}`, { opacity: 0.95 }, { opacity: 0, duration: 1.1, ease: "power2.out" }, at + 1.45);
      });
      loops.push(outward);

      // ---- Intelligence core: breathing glow, floating crystal, rotating segmented rings ----
      loops.push(
        gsap.to(".boe-core-glow", { scale: 1.12, opacity: 0.75, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut", svgOrigin: `${CX} ${CRYSTAL_MID}` }),
        gsap.to(".boe-crystal-float", { y: -5, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" }),
        gsap.to(".boe-seg-a", { strokeDashoffset: -600, duration: 11, repeat: -1, ease: "none" }),
        gsap.to(".boe-seg-b", { strokeDashoffset: 480, duration: 8, repeat: -1, ease: "none" }),
        gsap.to(".boe-seg-c", { strokeDashoffset: -900, duration: 28, repeat: -1, ease: "none" }),
        gsap.to(".boe-seg-d", { strokeDashoffset: 1100, duration: 40, repeat: -1, ease: "none" }),
        gsap.to(".boe-plate", { y: -6, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.9 }),
        gsap.to(".boe-cube", { y: -10, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.5 }),
        gsap.to(".boe-mod-float", { y: -4, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: { each: 0.24, from: "random" } }),
        gsap.to(".boe-sweep", { rotation: 360, duration: 7, repeat: -1, ease: "none", svgOrigin: "0 0" }),
        gsap.fromTo(".boe-ripple", { scale: 0.55, opacity: 0.55 }, { scale: 1.9, opacity: 0, duration: 3.6, repeat: -1, ease: "power1.out", stagger: { each: 1.2, repeat: -1 }, svgOrigin: `${CX} ${HUB.ground + 10}` })
      );
      ambientRef.current = loops;
      applyRun();

      // ---- Visibility: stop when off screen or the tab is hidden ----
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

      // ---- Depth parallax: background and foreground move in opposite directions (max 8px) ----
      let off = () => {};
      if (window.matchMedia("(pointer: fine)").matches) {
        const fx = gsap.quickTo(".boe-fg", "x", { duration: 0.9, ease: "power3.out" });
        const fy = gsap.quickTo(".boe-fg", "y", { duration: 0.9, ease: "power3.out" });
        const bx = gsap.quickTo(".boe-bgp", "x", { duration: 1.2, ease: "power3.out" });
        const by = gsap.quickTo(".boe-bgp", "y", { duration: 1.2, ease: "power3.out" });
        const stage = svg.parentElement!;
        const move = (ev: PointerEvent) => {
          const r = stage.getBoundingClientRect();
          const nx = Math.max(-1, Math.min(1, (ev.clientX - r.left - r.width / 2) / (r.width / 2)));
          const ny = Math.max(-1, Math.min(1, (ev.clientY - r.top - r.height / 2) / (r.height / 2)));
          fx(nx * 8);
          fy(ny * 6);
          bx(nx * -5);
          by(ny * -4);
        };
        const leave = () => {
          fx(0); fy(0); bx(0); by(0);
        };
        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerleave", leave);
        off = () => {
          stage.removeEventListener("pointermove", move);
          stage.removeEventListener("pointerleave", leave);
        };
      }

      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        off();
      };
    },
    { scope: rootRef, dependencies: [applyRun] }
  );

  // ---- Selection and keyboard ----
  const select = useCallback((i: number) => {
    setSelected((cur) => (cur === i ? null : i));
    setScopeOpen(false);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const onModKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(i);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      modRefs.current[(i + 1) % MODS.length]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      modRefs.current[(i + MODS.length - 1) % MODS.length]?.focus();
    }
  };

  const active = hovered ?? selected;
  const sel = selected !== null ? MODS[selected] : null;

  const renderModule = (m: (typeof MODS)[number]) => {
    const on = active === m.i;
    const isSel = selected === m.i;
    const isSpot = spotOn && spot === m.i;
    const { w, h, r, slab, base } = TILE;
    return (
      <g key={m.cap.id} transform={`translate(${m.top.x.toFixed(1)} ${m.top.y.toFixed(1)})`}>
        <g className="boe-mod-in">
          <g className="boe-mod-float">
          <g
            ref={(el) => {
              modRefs.current[m.i] = el;
            }}
            className={`boe-mod${on ? " is-on" : ""}${isSel ? " is-sel" : ""}${isSpot ? " is-spot" : ""}`}
            role="button"
            tabIndex={0}
            aria-pressed={isSel}
            aria-label={`${m.cap.name}: ${m.cap.summary}`}
            onPointerEnter={() => setHovered(m.i)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(m.i)}
            onBlur={() => setHovered(null)}
            onClick={() => select(m.i)}
            onKeyDown={(e) => onModKey(e, m.i)}
          >
            <ellipse className="boe-mod-shadow" cx={0} cy={slab + base + 8} rx={w * 1.02} ry={h * 0.95} />
            <ellipse className="boe-mod-halo" cx={0} cy={slab + base + 4} rx={w * 1.5} ry={h * 1.45} />
            <ellipse id={`boe-ping-${m.i}`} className="boe-mod-ping" cx={0} cy={slab + base + 4} rx={w * 1.6} ry={h * 1.55} />
            <g className="boe-mod-body">
              <path className="boe-mod-base" d={extrusionPath(w, h, r, base)} transform={`translate(0 ${slab})`} />
              <path className="boe-mod-slab" d={extrusionPath(w, h, r, slab)} />
              <path className="boe-mod-top" d={diamondPath(w, h, r)} />
              <path className="boe-mod-top-on" d={diamondPath(w, h, r)} />
              <path className="boe-mod-rim" d={diamondPath(w - 11, h - 6.3, r * 0.7)} />
              <g className="boe-mod-icon" transform="translate(-15 -16.5) scale(1.25)">
                {ICONS[m.cap.id]}
              </g>
            </g>
            <g className="boe-mod-label" transform={`translate(0 ${h + slab + base + 24})`}>
              <text className="boe-l1" textAnchor="middle">{m.label.l1}</text>
              <text className="boe-l2" textAnchor="middle" y={16}>
                {m.cap.num} · {m.label.l2}
              </text>
              <text className="boe-ls" textAnchor="middle" y={6}>{m.label.short}</text>
            </g>
            <path className="boe-mod-hit" d={diamondPath(w + 12, h + 22, 6, 18)} />
          </g>
          </g>
        </g>
      </g>
    );
  };

  const hubSlabs = useMemo(
    () =>
      HUB.slabs.map((s, k) => {
        const y = HUB.ground - k * HUB.step;
        const h = s.w * ISO;
        return (
          <g key={k} transform={`translate(${CX} ${y})`}>
          <g className={`boe-slab boe-slab-${s.tone}`}>
            <path className="boe-slab-side" d={extrusionPath(s.w, h, 16, s.depth)} />
            <path className="boe-slab-top" d={diamondPath(s.w, h, 16)} />
            {s.tone === "base" && (
              <>
                <path className="boe-slab-mark" d={diamondPath(s.w - 14, h - 8, 12)} />
                <path className="boe-slab-edge" d={`M${-s.w + 6},${3} L0,${h + 3} L${s.w - 6},${3}`} />
              </>
            )}
            {s.tone === "glass" && <path className="boe-slab-shine" d={diamondPath(s.w - 18, h - 10, 10)} />}
          </g>
          </g>
        );
      }),
    []
  );

  return (
    <div className="boe" ref={rootRef} data-running="true">
      <div className="boe-stage">
        <svg
          ref={svgRef}
          className="boe-svg"
          viewBox={compact ? "62 92 876 612" : `${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
          role="group"
          aria-label="ProVerv business operations engine: ten consulting areas connected to a central operations core. Select an area to see what we assess and deliver."
        >
          <defs>
            <linearGradient id="boe-g-top" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#f0f3fa" />
            </linearGradient>
            <linearGradient id="boe-g-top-on" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5071c5" />
              <stop offset="1" stopColor="#244db6" />
            </linearGradient>
            <linearGradient id="boe-g-slab" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f6f8fc" />
              <stop offset="0.5" stopColor="#e9edf8" />
              <stop offset="1" stopColor="#d5ddf1" />
            </linearGradient>
            <linearGradient id="boe-g-base" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#4568c1" />
              <stop offset="0.55" stopColor="#244db6" />
              <stop offset="1" stopColor="#203e8e" />
            </linearGradient>
            <linearGradient id="boe-g-sweep" x1="0" y1="0" x2="1" y2="-0.5">
              <stop offset="0" stopColor="#244db6" stopOpacity="0" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="boe-g-beam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#244db6" stopOpacity="0.55" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="boe-g-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="1" stopColor="#cad4ed" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="boe-g-cr-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8098d5" stopOpacity="0.95" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="boe-g-cr-b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bbc8e8" stopOpacity="0.95" />
              <stop offset="1" stopColor="#5071c5" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="boe-g-cr-c" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e7ebf7" stopOpacity="0.98" />
              <stop offset="1" stopColor="#8da2d9" stopOpacity="0.95" />
            </linearGradient>
            <radialGradient id="boe-g-core" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="0.25" stopColor="#dee4f4" stopOpacity="0.9" />
              <stop offset="0.6" stopColor="#244db6" stopOpacity="0.25" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="boe-g-floor" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#244db6" stopOpacity="0.16" />
              <stop offset="0.55" stopColor="#244db6" stopOpacity="0.05" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="boe-g-halo" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#244db6" stopOpacity="0.42" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="boe-g-pearl" cx="0.38" cy="0.35" r="0.7">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.6" stopColor="#e9edf8" />
              <stop offset="1" stopColor="#acbbe3" />
            </radialGradient>
            <radialGradient id="boe-g-fade" cx="0.5" cy="0.52" r="0.55">
              <stop offset="0.25" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="boe-m-fade">
              <rect x={VB.x - 40} y={VB.y - 40} width={VB.w + 80} height={VB.h + 80} fill="url(#boe-g-fade)" />
            </mask>
            <pattern id="boe-p-dots" width="23" height="13.3" patternUnits="userSpaceOnUse">
              <circle cx="11.5" cy="6.65" r="1" fill="#244db6" fillOpacity="0.22" />
            </pattern>
            <filter id="boe-f-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <filter id="boe-f-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>

          {/* ===== Background environment ===== */}
          <g className="boe-bgp">
            <g className="boe-bg" aria-hidden="true">
              <ellipse cx={CX} cy={HUB.ground} rx={430} ry={260} fill="url(#boe-g-floor)" />
              <g mask="url(#boe-m-fade)">
                <path className="boe-grid" d={GRID_LINES} />
                <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="url(#boe-p-dots)" />
              </g>
              {PLATES.map((p, k) => (
                <g key={k} transform={`translate(${p.x} ${p.y})`} opacity={p.o}>
                  <g className="boe-plate">
                    <path className="boe-plate-side" d={extrusionPath(p.w, p.w * ISO, 14, 5)} />
                    <path className="boe-plate-top" d={diamondPath(p.w, p.w * ISO, 14)} />
                    <path className="boe-plate-line" d={diamondPath(p.w - 16, p.w * ISO - 9, 10)} />
                  </g>
                </g>
              ))}
              {CUBES.map((c, k) => {
                const cp = cubePaths(c.s);
                return (
                  <g key={`cube${k}`} transform={`translate(${c.x} ${c.y})`}>
                    <g className="boe-cube" style={{ ["--d" as string]: `${c.d}s` }}>
                      <path className="boe-cube-l" d={cp.left} />
                      <path className="boe-cube-r" d={cp.right} />
                      <path className="boe-cube-t" d={cp.top} />
                    </g>
                  </g>
                );
              })}
              <g className="boe-traces">
                {TRACES.map((d, k) => (
                  <path key={k} d={d} />
                ))}
                {TRACES.map((d, k) => {
                  const end = d.trim().split(" ").pop()!.replace("L", "").split(",").map(Number);
                  return <circle key={`n${k}`} cx={end[0]} cy={end[1]} r={3.4} fill="url(#boe-g-pearl)" />;
                })}
              </g>
            </g>
            <g className="boe-orbit" aria-hidden="true">
              <path className="boe-orbit-line" d={ellipsePath(458, 292)} />
              <path className="boe-ticks" d={TICKS} />
              <path className="boe-seg boe-seg-d" d={ellipsePath(492, 314)} />
            </g>
            <g className="boe-orbit" aria-hidden="true">
              <path className="boe-orbit-line is-soft" d={ellipsePath(300, 190)} />
              <path className="boe-seg boe-seg-c" d={ellipsePath(240, 150)} />
            </g>
          </g>

          {/* ===== Foreground: streams, modules, intelligence core ===== */}
          <g className="boe-fg">
            {/* ground rings around the core */}
            <g className="boe-orbit" aria-hidden="true">
              <path className="boe-seg boe-seg-a" d={ellipsePath(172, 100, CX, HUB.ground + 10)} />
              <path className="boe-seg boe-seg-b" d={ellipsePath(204, 120, CX, HUB.ground + 10)} />
            </g>

            {/* ripples and a scanning sweep on the floor around the core */}
            <g aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <path key={`rip${k}`} className="boe-ripple" d={ellipsePath(150, 150 * ISO, CX, HUB.ground + 10)} />
              ))}
              <g transform={`translate(${CX} ${HUB.ground + 10}) scale(1 ${ISO})`}>
                <g className="boe-sweep">
                  <path d="M0,0 L260,0 A260,260 0 0 0 225.2,-130 Z" fill="url(#boe-g-sweep)" />
                  <path d="M0,0 L260,0" className="boe-sweep-edge" />
                </g>
              </g>
            </g>

            {/* data streams */}
            <g aria-hidden="true" fill="none">
              {MODS.map((m) => {
                const on = active === m.i;
                const isSpot = spotOn && spot === m.i;
                return (
                  <g key={m.cap.id} className={`boe-stream${on ? " is-on" : ""}${isSpot ? " is-spot" : ""}`}>
                    <path className="boe-ch" d={m.stream} />
                    <path className="boe-flow" d={m.stream} />
                    <path id={`boe-s-${m.i}`} className="boe-core" d={m.stream} />
                  </g>
                );
              })}
            </g>
            <g aria-hidden="true">
              {MODS.map((m) =>
                Array.from({ length: PARTICLES }, (_, k) => (
                  <g key={`${m.cap.id}-${k}`} id={`boe-pt-${m.i}-${k}`} className="boe-particle">
                    <circle r={15} fill="url(#boe-g-halo)" />
                    <circle r={5} fill="url(#boe-g-pearl)" className="boe-pearl" />
                  </g>
                ))
              )}
            </g>

            {/* insight pulses travelling back out from the core to each area */}
            <g aria-hidden="true">
              {MODS.map((m) => (
                <g key={`out-${m.cap.id}`} id={`boe-out-${m.i}`} className="boe-out">
                  <circle r={22} fill="url(#boe-g-halo)" />
                  <circle r={6.5} className="boe-out-core" />
                </g>
              ))}
            </g>

            {/* modules behind the core */}
            {BACK.map(renderModule)}

            {/* the intelligence core */}
            <g className="boe-hub" aria-hidden="true">
              <ellipse cx={CX} cy={HUB.ground + 40} rx={150} ry={62} fill="#15151b" opacity={0.1} filter="url(#boe-f-blur)" />
              <ellipse cx={CX} cy={HUB.ground} rx={250} ry={140} fill="url(#boe-g-floor)" />
              {hubSlabs}
              <g className="boe-crystal">
                <g className="boe-crystal-float">
                  {/* rear halves of the floating segmented rings */}
                  <path className="boe-hub-ring boe-seg boe-seg-a is-back" d={arcPath(118, 118 * ISO, 180, 360, CX, CRYSTAL_MID)} />
                  <path className="boe-hub-ring boe-seg boe-seg-b is-back" d={arcPath(90, 90 * ISO, 180, 360, CX, CRYSTAL_MID - 42)} />
                  <rect className="boe-beam" x={CX - 16} y={CRYSTAL.tip.y - 110} width={32} height={118} fill="url(#boe-g-beam)" opacity={0.18} />
                  <rect className="boe-beam" x={CX - 1.2} y={CRYSTAL.tip.y - 96} width={2.4} height={100} fill="url(#boe-g-beam)" />
                  <ellipse className="boe-core-glow" cx={CX} cy={CRYSTAL_MID} rx={112} ry={112} fill="url(#boe-g-core)" />
                  {CRYSTAL.caps.map((f) => (
                    <polygon key={f.key} points={f.points} className={`boe-cr-face boe-cr-cap-${f.i}`} />
                  ))}
                  {CRYSTAL.sides.map((f) => (
                    <polygon key={f.key} points={f.points} className={`boe-cr-face boe-cr-side-${f.i}`} />
                  ))}
                  <path
                    className="boe-cr-lines"
                    d={`M${CX},${CRYSTAL.tip.y + 8} L${CX},${HUB_TOP + HUB.crystal.r * ISO - 4} M${CX - 18},${HUB_TOP - 20} L${CX - 6},${HUB_TOP - 34} L${CX - 6},${HUB_TOP - 52} M${CX + 20},${HUB_TOP - 14} L${CX + 8},${HUB_TOP - 28}`}
                  />
                  <circle cx={CX} cy={CRYSTAL_MID - 6} r={5} className="boe-cr-spark" />
                  {/* front halves */}
                  <path className="boe-hub-ring boe-seg boe-seg-a" d={arcPath(118, 118 * ISO, 0, 180, CX, CRYSTAL_MID)} />
                  <path className="boe-hub-ring boe-seg boe-seg-b" d={arcPath(90, 90 * ISO, 0, 180, CX, CRYSTAL_MID - 42)} />
                </g>
              </g>
              <g transform={`translate(${CX} ${HUB.ground + HUB.slabs[0].w * ISO + HUB.slabs[0].depth + 24})`}>
                <g className="boe-slab">
                  <rect className="boe-plate-tag" x={-82} y={-14} width={164} height={28} rx={14} />
                  <text className="boe-hub-label" textAnchor="middle" y={4.5}>
                    PROVERV · OPERATIONS
                  </text>
                </g>
              </g>
            </g>

            {/* modules in front of the core */}
            {FRONT.map(renderModule)}
          </g>
        </svg>

        <button type="button" className="boe-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          <span aria-hidden="true" className={`boe-pause-icon${paused ? " is-paused" : ""}`} />
          {paused ? "Play animation" : "Pause animation"}
        </button>
      </div>

      {/* ===== Contextual information, outside the graphic ===== */}
      <div className="boe-panel" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {sel ? (
            <motion.div
              key={sel.cap.id}
              className="boe-panel-in"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="boe-panel-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24">{ICONS[sel.cap.id]}</svg>
              </div>
              <div className="boe-panel-main">
                <p className="boe-panel-k">Consulting area {sel.cap.num} / 10</p>
                <h3 className="boe-panel-t">{sel.cap.name}</h3>
                <p className="boe-panel-d">{sel.cap.summary}</p>
              </div>
              <div className="boe-panel-del">
                <p className="boe-panel-k">Consulting deliverable</p>
                <p className="boe-panel-dv">{sel.cap.delivers}</p>
                <div className="boe-panel-act">
                  <button type="button" className="boe-scope" aria-expanded={scopeOpen} onClick={() => setScopeOpen((v) => !v)}>
                    {scopeOpen ? "Hide audit scope" : "Show audit scope"}
                  </button>
                  <a
                    href={`#services`}
                    className="link"
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent("pv:select-area", { detail: sel.cap.id }));
                    }}
                  >
                    View {sel.cap.name}
                  </a>
                </div>
              </div>
              <AnimatePresence initial={false}>
                {scopeOpen && (
                  <motion.dl
                    key="scope"
                    className="boe-panel-scope"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div>
                      <dt>We assess</dt>
                      <dd>{sel.cap.assesses}</dd>
                    </div>
                    <div>
                      <dt>The Audit covers</dt>
                      <dd>{sel.cap.audits}</dd>
                    </div>
                  </motion.dl>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              className="boe-panel-idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <p className="boe-panel-t">Ten consulting areas. One connected operation.</p>
              <p className="boe-panel-d">Select an area to see what we assess and what we deliver.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
