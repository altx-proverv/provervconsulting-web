"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { lenses } from "@/content/site";
import { MORE_ICONS, ICONS } from "@/components/ecosystem/icons";
import { diamondPath, extrusionPath } from "@/components/ecosystem/geometry";
import SectionHead from "./SectionHead";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

// One workflow, examined through four lenses. Steps are illustrative, not client data.
const STEPS = [
  { x: 150, label: "Request", icon: ICONS.marketing },
  { x: 375, label: "Review", icon: MORE_ICONS.duplication },
  { x: 600, label: "Handoff", icon: MORE_ICONS.handoff },
  { x: 825, label: "Approval", icon: MORE_ICONS.check },
  { x: 1050, label: "Delivery", icon: ICONS.delivery },
];
const Y = 200;
const LINE = `M60,${Y + 26} L1140,${Y + 26}`;
const LENS_X = [262, 600, 488, 825]; // where the lens settles for each lens

export default function AuditSection() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // On small screens the graphic is wider than the screen: keep the active item in view.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = stageRef.current;
    if (!st || st.scrollWidth <= st.clientWidth + 4) return;
    const svg = st.querySelector("svg")!;
    const scale = svg.clientWidth / 1200;
    st.scrollTo({ left: Math.max(0, LENS_X[active] * scale - st.clientWidth / 2), behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % lenses.length), 4200);
    return () => window.clearInterval(id);
  }, [auto]);

  const { contextSafe } = useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(".au-lens", { x: LENS_X[0] });
        return;
      }
      const loops: gsap.core.Animation[] = [];
      gsap.utils.toArray<SVGGElement>(".au-pearl").forEach((el, k) => {
        loops.push(
          gsap.fromTo(el, { motionPath: { path: "#au-line", start: 0, end: 0 } }, { motionPath: { path: "#au-line", start: 0, end: 1 }, duration: 6, ease: "none", repeat: -1, delay: -k * 0.6 })
        );
      });
      loops.push(gsap.to(".au-lens-ring", { rotation: 360, duration: 10, repeat: -1, ease: "none", transformOrigin: "50% 50%" }));
      loops.push(gsap.fromTo(".au-queue circle.q", { y: -4 }, { y: 4, duration: 0.6, repeat: -1, yoyo: true, stagger: 0.1, ease: "sine.inOut" }));
      loops.push(gsap.fromTo(".au-ghost", { x: 0, y: 0, opacity: 0.25 }, { x: 18, y: -12, opacity: 0.85, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      loops.push(gsap.fromTo(".au-shield", { y: 0 }, { y: -8, duration: 1.4, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      gsap.set(".au-lens", { x: LENS_X[0] });
      const io = new IntersectionObserver(([e]) => loops.forEach((l) => (e.isIntersecting ? l.resume() : l.pause())));
      if (root.current) io.observe(root.current);
      return () => io.disconnect();
    },
    { scope: root }
  );

  // Move the lens when the active lens changes.
  useEffect(() => {
    const go = contextSafe(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(".au-lens", { x: LENS_X[active], duration: reduce ? 0 : 0.9, ease: "power3.inOut" });
    });
    go();
  }, [active, contextSafe]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const n = (i + 1) % lenses.length;
      pick(n);
      tabs.current[n]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = (i + lenses.length - 1) % lenses.length;
      pick(n);
      tabs.current[n]?.focus();
    }
  };

  return (
    <section id="audit" ref={root} className="sx" aria-labelledby="au-h">
      <div className="wrap">
        <SectionHead
          split
          id="au-h"
          num="04"
          eyebrow="The Business Operations Audit"
          title="How we assess cost drivers."
          lede="The Audit is the first paid engagement. Within the function or workflow in scope, it applies four lenses to your actual workflows and baseline data."
        />

        <div className="au-stage x-scroll" ref={stageRef} data-lens={lenses[active].id} aria-hidden="true">
          <svg viewBox="0 0 1200 380" className="au-svg">
            <defs>
              <radialGradient id="au-halo">
                <stop offset="0" stopColor="#244db6" stopOpacity="0.4" />
                <stop offset="1" stopColor="#244db6" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="au-lens-g">
                <stop offset="0.75" stopColor="#244db6" stopOpacity="0" />
                <stop offset="1" stopColor="#244db6" stopOpacity="0.08" />
              </radialGradient>
            </defs>
            <path className="dg-ch" d={LINE} />
            <path className="dg-flow" d={LINE} />
            <path id="au-line" className="dg-core" d={LINE} />
            {Array.from({ length: 10 }, (_, k) => (
              <g key={k} className="au-pearl">
                <circle r={11} fill="url(#au-halo)" />
                <circle r={4.2} className="dg-pearl-c" />
              </g>
            ))}

            {/* lens 03: duplicated steps (ghost tiles) */}
            <g className="au-ov au-ov-duplication">
              {[375, 825].map((x) => (
                <g key={x} transform={`translate(${x} ${Y})`}>
                  <path className="au-ghost" d={diamondPath(52, 30, 8)} />
                </g>
              ))}
            </g>

            {STEPS.map((s) => (
              <g key={s.label} transform={`translate(${s.x} ${Y})`}>
                <path className="dg-base" d={extrusionPath(52, 30, 8, 7)} transform="translate(0 12)" />
                <path className="dg-slab" d={extrusionPath(52, 30, 8, 12)} />
                <path className="dg-top" d={diamondPath(52, 30, 8)} />
                <g className="dg-icon" transform="translate(-13.2 -15) scale(1.1)">{s.icon}</g>
                <text className="au-step" y={78} textAnchor="middle">{s.label}</text>
              </g>
            ))}

            {/* lens 01: time and effort leaking (draining clocks) */}
            <g className="au-ov au-ov-time">
              {[150, 375, 825].map((x, k) => (
                <g key={x} transform={`translate(${x} ${Y - 92})`}>
                  <circle r={22} className="au-clock-bg" />
                  <circle r={22} className="au-clock" style={{ animationDelay: `${k * 0.5}s` }} transform="rotate(-90)" />
                  <path d="M0,-11 L0,0 L8,6" className="au-clock-hand" />
                </g>
              ))}
            </g>

            {/* lens 02: work piling up at a handoff */}
            <g className="au-ov au-ov-handoffs">
              <g className="au-queue" transform={`translate(600 ${Y - 74})`}>
                {[0, 1, 2, 3, 4].map((k) => (
                  <circle key={k} className="q" cx={(k - 2) * 15} cy={-(k % 2) * 10} r={6} />
                ))}
                <ellipse className="au-warn" cx={0} cy={86} rx={72} ry={38} />
              </g>
            </g>

            {/* lens 04: governance, thresholds and accountability */}
            <g className="au-ov au-ov-governance">
              <path d={`M60,${Y - 70} L1140,${Y - 70}`} className="au-threshold" />
              <text x={64} y={Y - 80} className="au-threshold-t">Approval threshold</text>
              <g className="au-shield" transform={`translate(${825 - 22} ${Y - 128}) scale(1.85)`}>
                {MORE_ICONS.shield}
              </g>
            </g>

            {/* the audit lens */}
            <g className="au-lens">
              <g transform={`translate(0 ${Y + 6})`}>
                <circle r={104} fill="url(#au-lens-g)" />
                <circle r={104} className="au-lens-edge" />
                <circle r={116} className="au-lens-ring" />
              </g>
            </g>
          </svg>
        </div>

        <div className="au-tabs" role="tablist" aria-label="Audit lenses">
          {lenses.map((l, i) => (
            <button
              key={l.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`au-tab-${l.id}`}
              aria-selected={active === i}
              aria-controls="au-panel"
              tabIndex={active === i ? 0 : -1}
              className={`au-tab${active === i ? " is-on" : ""}`}
              onClick={() => pick(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="au-tab-n">{l.num}</span>
              <span className="au-tab-t">{l.name}</span>
              <span className="au-tab-bar" aria-hidden="true">
                <span key={`${active}-${auto}`} className={auto && active === i ? "is-run" : ""} />
              </span>
            </button>
          ))}
        </div>
        <div id="au-panel" role="tabpanel" aria-labelledby={`au-tab-${lenses[active].id}`} className="au-panel">
          <p key={lenses[active].id} className="au-panel-t">{lenses[active].text}</p>
        </div>
      </div>
    </section>
  );
}
