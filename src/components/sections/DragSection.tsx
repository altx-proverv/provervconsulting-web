"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { drags } from "@/content/site";
import { MORE_ICONS } from "@/components/ecosystem/icons";
import { diamondPath, extrusionPath } from "@/components/ecosystem/geometry";
import SectionHead from "./SectionHead";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

// A workflow pipeline: work flows left to right through five checkpoints.
// At each checkpoint some work stalls and leaks out (red); the active drag leaks most.
const W = 1200;
const Y = 176;
const GATES = [150, 375, 600, 825, 1050];
const PIPE = `M20,${Y} C220,${Y - 26} 300,${Y + 26} 470,${Y} S760,${Y - 26} 920,${Y} S1080,${Y + 20} 1180,${Y}`;
const FLOW = 16;

export default function DragSection() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  // On small screens the graphic is wider than the screen: keep the active item in view.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = stageRef.current;
    if (!st || st.scrollWidth <= st.clientWidth + 4) return;
    const svg = st.querySelector("svg")!;
    const scale = svg.clientWidth / 1200;
    st.scrollTo({ left: Math.max(0, GATES[active] * scale - st.clientWidth / 2), behavior: "smooth" });
  }, [active]);

  // Cycle through the drags until the visitor picks one.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % drags.length), 3200);
    return () => window.clearInterval(id);
  }, [auto]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const loops: gsap.core.Animation[] = [];
      gsap.utils.toArray<SVGGElement>(".dg-pearl").forEach((el, k) => {
        loops.push(
          gsap.fromTo(
            el,
            { motionPath: { path: "#dg-pipe", start: 0, end: 0 } },
            { motionPath: { path: "#dg-pipe", start: 0, end: 1 }, duration: 8, ease: "none", repeat: -1, delay: -(k * 8) / FLOW }
          )
        );
      });
      gsap.utils.toArray<SVGGElement>(".dg-leak").forEach((g, gi) => {
        const drops = g.querySelectorAll(".dg-drop");
        drops.forEach((d, k) => {
          loops.push(
            gsap.fromTo(
              d,
              { y: 0, opacity: 0, scale: 0.6 },
              {
                keyframes: [
                  { opacity: 1, scale: 1, duration: 0.25 },
                  { y: 72, opacity: 0, duration: 1.3, ease: "power2.in" },
                ],
                repeat: -1,
                repeatDelay: 0.5,
                delay: k * 0.6 + gi * 0.2,
              }
            )
          );
        });
      });
      const io = new IntersectionObserver(([e]) => loops.forEach((l) => (e.isIntersecting ? l.resume() : l.pause())));
      if (root.current) io.observe(root.current);
      return () => io.disconnect();
    },
    { scope: root }
  );

  return (
    <section id="problem" ref={root} className="sx" aria-labelledby="dg-h">
      <div className="wrap">
        <SectionHead
          split
          id="dg-h"
          num="02"
          eyebrow="Value Stream Mapping"
          title="Growth often hides operational waste."
          lede="As organizations scale, workflows fragment across disconnected tools and teams. Costs rise quietly through friction rather than headcount alone."
        />
      </div>

      <div className="dg-stage x-scroll" ref={stageRef} aria-hidden="true">
        <svg viewBox={`0 100 ${W} 250`} className="dg-svg">
          <defs>
            <radialGradient id="dg-halo">
              <stop offset="0" stopColor="#244db6" stopOpacity="0.4" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dg-red">
              <stop offset="0" stopColor="#a83828" stopOpacity="0.45" />
              <stop offset="1" stopColor="#a83828" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dg-fade" x1="0" x2="1">
              <stop offset="0" stopColor="#244db6" stopOpacity="0.9" />
              <stop offset="1" stopColor="#244db6" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <text className="dg-end" x={20} y={Y - 40}>Workflow</text>
          <text className="dg-end" x={1180} y={Y - 40} textAnchor="end">Waste Identified</text>
          <path className="dg-ch" d={PIPE} />
          <path className="dg-flow" d={PIPE} />
          <path id="dg-pipe" className="dg-core" d={PIPE} />
          {Array.from({ length: FLOW }, (_, k) => (
            <g key={k} className="dg-pearl">
              <circle r={12} fill="url(#dg-halo)" />
              <circle r={4.5} className="dg-pearl-c" />
            </g>
          ))}
          {GATES.map((x, i) => {
            const on = active === i;
            return (
              <g key={i} transform={`translate(${x} ${Y - 10})`} className={`dg-gate${on ? " is-on" : ""}`}>
                <g className="dg-leak">
                  {[0, 1, 2].map((k) => (
                    <g key={k} transform={`translate(${(k - 1) * 12} 40)`}>
                      <g className="dg-drop">
                        <circle r={10} fill="url(#dg-red)" />
                        <circle r={4} className="dg-drop-c" />
                      </g>
                    </g>
                  ))}
                </g>
                {on && <ellipse className="dg-ring" cx={0} cy={22} rx={60} ry={30} />}
                <path className="dg-base" d={extrusionPath(48, 27, 8, 7)} transform="translate(0 11)" />
                <path className="dg-slab" d={extrusionPath(48, 27, 8, 11)} />
                <path className="dg-top" d={diamondPath(48, 27, 8)} />
                <g className="dg-icon" transform="translate(-13.2 -15) scale(1.1)">{MORE_ICONS[drags[i].id]}</g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="wrap">
        <ol className="dg-list" role="list">
          {drags.map((d, i) => (
            <li key={d.id} className={active === i ? "is-on" : ""}>
              <button
                type="button"
                onMouseEnter={() => {
                  setAuto(false);
                  setActive(i);
                }}
                onFocus={() => {
                  setAuto(false);
                  setActive(i);
                }}
                onClick={() => {
                  setAuto(false);
                  setActive(i);
                }}
                aria-pressed={active === i}
              >
                <span className="dg-n">0{i + 1}</span>
                <span className="dg-name">{d.name}</span>
                <span className="dg-text">{d.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
