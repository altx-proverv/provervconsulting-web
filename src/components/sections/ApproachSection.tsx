"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { pillars } from "@/content/site";
import { MORE_ICONS, ICONS } from "@/components/ecosystem/icons";
import { diamondPath, extrusionPath } from "@/components/ecosystem/geometry";
import SectionHead from "./SectionHead";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

// Two inputs converge on one output:
// left, human judgment (a lens with context rings); right, AI-assisted analysis (a data field being scanned).
const COLS = 12;
const ROWS = 7;
// a diagonal "pattern" the scan surfaces in the data field
const PATTERN = new Set(["1-5", "2-5", "3-4", "4-4", "5-3", "6-3", "7-2", "8-2", "9-1", "10-1", "4-5", "8-3"]);
const LEFT = "M300,210 C380,210 420,250 520,250";
const RIGHT = "M900,210 C820,210 780,250 680,250";

export default function ApproachSection() {
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = stageRef.current;
    if (st && st.scrollWidth > st.clientWidth + 4) st.scrollLeft = (st.scrollWidth - st.clientWidth) / 2;
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const loops: gsap.core.Animation[] = [];
      loops.push(gsap.to(".ap-scan", { x: 300, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      loops.push(gsap.to(".ap-dot.is-pattern", { opacity: 1, scale: 1.6, duration: 0.5, stagger: { each: 0.12, repeat: -1, yoyo: true, repeatDelay: 1.6 }, transformOrigin: "50% 50%" }));
      loops.push(gsap.to(".ap-ring-a", { rotation: 360, duration: 18, repeat: -1, ease: "none", svgOrigin: "200 210" }));
      loops.push(gsap.to(".ap-ring-b", { rotation: -360, duration: 26, repeat: -1, ease: "none", svgOrigin: "200 210" }));
      loops.push(gsap.fromTo(".ap-note", { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.6, stagger: { each: 0.7, repeat: -1, yoyo: true, repeatDelay: 1.4 } }));
      ["#ap-l", "#ap-r"].forEach((path, side) => {
        gsap.utils.toArray<SVGGElement>(side ? ".ap-pr" : ".ap-pl").forEach((el, k) => {
          loops.push(
            gsap.fromTo(
              el,
              { motionPath: { path, start: 0, end: 0 }, opacity: 0 },
              {
                keyframes: [{ opacity: 1, duration: 0.3 }, { opacity: 1, duration: 1.6 }, { opacity: 0, duration: 0.3 }],
                motionPath: { path, start: 0, end: 1 },
                duration: 2.2,
                ease: "power1.inOut",
                repeat: -1,
                delay: k * 0.75 + side * 0.35,
              }
            )
          );
        });
      });
      loops.push(gsap.to(".ap-out-glow", { scale: 1.25, opacity: 0.4, duration: 1.4, repeat: -1, yoyo: true, ease: "sine.inOut", transformOrigin: "50% 50%" }));
      const io = new IntersectionObserver(([e]) => loops.forEach((l) => (e.isIntersecting ? l.resume() : l.pause())));
      if (root.current) io.observe(root.current);
      return () => io.disconnect();
    },
    { scope: root }
  );

  return (
    <section id="approach" ref={root} className="sx is-wash" aria-labelledby="ap-h">
      <div className="wrap">
        <SectionHead
          id="ap-h"
          num="03"
          eyebrow="Our approach"
          title="Human intelligence, enhanced by AI-assisted analysis."
          lede="Every engagement combines experienced operational consulting with structured, AI-assisted analysis, applied to your actual workflows and data."
          center
        />
        <div className="ap-stage x-scroll" ref={stageRef} aria-hidden="true">
          <svg viewBox="0 0 1200 420" className="ap-svg">
            <defs>
              <radialGradient id="ap-glow">
                <stop offset="0" stopColor="#244db6" stopOpacity="0.35" />
                <stop offset="1" stopColor="#244db6" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ap-scan-g" x1="0" x2="1">
                <stop offset="0" stopColor="#244db6" stopOpacity="0" />
                <stop offset="1" stopColor="#244db6" stopOpacity="0.28" />
              </linearGradient>
            </defs>

            {/* Human judgment: a lens with context rings and annotations */}
            <g>
              <text className="ap-head" x={200} y={58} textAnchor="middle">What experience weighs</text>
              <circle cx={200} cy={210} r={130} className="ap-ring-soft" />
              <circle cx={200} cy={210} r={104} className="ap-ring ap-ring-a" />
              <circle cx={200} cy={210} r={78} className="ap-ring ap-ring-b" />
              <circle cx={200} cy={210} r={50} className="ap-core" />
              <g transform="translate(176 186) scale(2)" className="ap-icon">{ICONS.people}</g>
              {[
                { x: 40, y: 92, t: "Context" },
                { x: 296, y: 120, t: "Governance" },
                { x: 30, y: 340, t: "Team constraints" },
                { x: 300, y: 320, t: "Nuance" },
              ].map((n) => (
                <g key={n.t} transform={`translate(${n.x} ${n.y})`}>
                  <g className="ap-note">
                    <rect x={-6} y={-15} width={n.t.length * 7.6 + 24} height={24} rx={12} className="ap-tag" />
                    <circle cx={6} cy={-3} r={3} className="ap-tag-dot" />
                    <text x={14} y={1} className="ap-tag-t">{n.t}</text>
                  </g>
                </g>
              ))}
            </g>

            {/* AI-assisted analysis: a data field being scanned, a pattern surfacing */}
            <g transform="translate(870 100)">
              <rect x={-14} y={-14} width={COLS * 26 + 2} height={ROWS * 32} rx={14} className="ap-field" />
              {Array.from({ length: COLS * ROWS }, (_, n) => {
                const c = n % COLS;
                const r = Math.floor(n / COLS);
                const on = PATTERN.has(`${c}-${r}`);
                return <circle key={n} cx={c * 26} cy={r * 30} r={3.2} className={`ap-dot${on ? " is-pattern" : ""}`} />;
              })}
              {/* the four Audit lenses, tagged on the patterns the analysis surfaces */}
              {[
                { x: 26, y: 150, t: "Time leakage", side: 1 },
                { x: 104, y: 120, t: "Handoff delays", side: 1 },
                { x: 182, y: 60, t: "Tool duplication", side: -1 },
                { x: 260, y: 30, t: "Spend outliers", side: -1 },
              ].map((l) => {
                const w = l.t.length * 6.9 + 18;
                const x0 = l.side > 0 ? l.x + 9 : l.x - 9 - w;
                return (
                  <g key={l.t} className="ap-lens">
                    <rect x={x0} y={l.y - 25} width={w} height={20} rx={10} className="ap-lens-pill" />
                    <text x={x0 + 9} y={l.y - 11} className="ap-lens-t">{l.t}</text>
                  </g>
                );
              })}
              <g className="ap-scan">
                <rect x={-40} y={-14} width={40} height={ROWS * 32} fill="url(#ap-scan-g)" />
                <line x1={0} x2={0} y1={-14} y2={ROWS * 32 + 8} className="ap-scan-line" />
                <rect x={-150} y={ROWS * 32 + 4} width={150} height={24} rx={12} className="ap-scan-pill" />
                <text x={-75} y={ROWS * 32 + 20} textAnchor="middle" className="ap-scan-t">AI-assisted analysis</text>
              </g>
              <text className="ap-head" x={(COLS * 26 - 26) / 2} y={-28} textAnchor="middle">Your operational data</text>
            </g>

            {/* streams into the shared recommendation */}
            <path id="ap-l" d={LEFT} className="ap-stream" />
            <path id="ap-r" d={RIGHT} className="ap-stream" />
            <path d={LEFT} className="ap-stream-flow" />
            <path d={RIGHT} className="ap-stream-flow" />
            {[0, 1, 2].map((k) => (
              <g key={`l${k}`} className="ap-pl">
                <circle r={11} fill="url(#ap-glow)" />
                <circle r={4} className="ap-pearl" />
              </g>
            ))}
            {[0, 1, 2].map((k) => (
              <g key={`r${k}`} className="ap-pr">
                <circle r={11} fill="url(#ap-glow)" />
                <circle r={4} className="ap-pearl" />
              </g>
            ))}

            <g transform="translate(600 236)">
              <ellipse className="ap-out-glow" cx={0} cy={18} rx={110} ry={62} fill="url(#ap-glow)" />
              <path className="dg-base" d={extrusionPath(74, 42, 10, 9)} transform="translate(0 14)" />
              <path className="dg-slab" d={extrusionPath(74, 42, 10, 14)} />
              <path className="ap-out-top" d={diamondPath(74, 42, 10)} />
              <g className="ap-out-icon" transform="translate(-17 -19) scale(1.45)">{MORE_ICONS.check}</g>
              <text className="ap-out-label" y={98} textAnchor="middle">Practical recommendations</text>
            </g>
          </svg>
        </div>

        <div className="ap-pillars">
          {pillars.map((p) => (
            <div key={p.id} className="ap-pillar">
              <p className="sx-k">{p.label}</p>
              <h3 className="sx-h3">{p.name}</h3>
              <p className="sx-p">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
