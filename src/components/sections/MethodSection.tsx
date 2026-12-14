"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { journey } from "@/content/site";
import { MORE_ICONS } from "@/components/ecosystem/icons";
import { diamondPath, extrusionPath } from "@/components/ecosystem/geometry";
import SectionHead from "./SectionHead";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const XS = [130, 443, 757, 1070];
const TY = 92;
const TRACK = `M${XS[0]},${TY + 30} L${XS[3]},${TY + 30}`;
const ICON_KEY = ["audit", "diagnose", "design", "advise"];

export default function MethodSection() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const stRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop: hold the section and let scrolling drive the journey.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const fill = root.current!.querySelector<SVGPathElement>(".mt-fill")!;
        const len = fill.getTotalLength();
        gsap.set(fill, { strokeDasharray: len, strokeDashoffset: len });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pin.current,
            start: "top top+=72",
            end: "+=1800",
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => setStep(Math.min(3, Math.floor(self.progress * 4 * 0.999 + 0.0))),
          },
        });
        stRef.current = tl.scrollTrigger ?? null;
        tl.to(fill, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0).to(".mt-head-dot", { x: XS[3] - XS[0], ease: "none", duration: 1 }, 0);
        return () => {
          stRef.current = null;
        };
      });
      // Ambient: the active station's ring pulses.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".mt-pulse", { scale: 1.6, opacity: 0, duration: 1.8, repeat: -1, ease: "power1.out", transformOrigin: "50% 50%" });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const go = (i: number) => {
    const st = stRef.current;
    if (st) {
      const y = st.start + ((i + 0.5) / 4) * (st.end - st.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      setStep(i);
    }
  };

  const s = journey[step];

  return (
    <section id="method" ref={root} className="sx is-wash mt" aria-labelledby="mt-h">
      <div ref={pin} className="mt-pin">
        <div className="wrap">
          <SectionHead
            split
            id="mt-h"
            num="05"
            eyebrow="Methodology"
            title="A four-stage methodology, from Audit to Advisory."
            lede="Each engagement focuses on one function or workflow and follows four stages. Implementation remains with your team."
          />

          <div className="mt-stage">
            <svg viewBox="0 0 1200 190" className="mt-svg" aria-hidden="true">
              <defs>
                <radialGradient id="mt-halo">
                  <stop offset="0" stopColor="#244db6" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#244db6" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path d={TRACK} className="mt-track" />
              <path d={TRACK} className="mt-fill" />
              <g className="mt-head-dot" transform={`translate(${XS[0]} ${TY + 30})`}>
                <circle r={16} fill="url(#mt-halo)" />
                <circle r={5.5} className="mt-head-c" />
              </g>
              {XS.map((x, i) => {
                const on = i === step;
                const done = i < step;
                return (
                  <g key={i} transform={`translate(${x} ${TY})`} className={`mt-st${on ? " is-on" : ""}${done ? " is-done" : ""}`}>
                    {on && <ellipse className="mt-pulse" cx={0} cy={28} rx={62} ry={34} />}
                    <g className="mt-st-body">
                      <path className="dg-base" d={extrusionPath(50, 29, 8, 7)} transform="translate(0 12)" />
                      <path className="dg-slab" d={extrusionPath(50, 29, 8, 12)} />
                      <path className="mt-st-top" d={diamondPath(50, 29, 8)} />
                      <g className="mt-st-icon" transform="translate(-13.2 -15) scale(1.1)">{MORE_ICONS[ICON_KEY[i]]}</g>
                    </g>
                  </g>
                );
              })}
            </svg>
            <ol className="mt-labels" role="list">
              {journey.map((j, i) => (
                <li key={j.id} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
                  <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined}>
                    <span className="mt-n">{j.num}</span>
                    <span className="mt-name">{j.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-detail" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.id}
                className="mt-detail-in"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div>
                  <p className="sx-k">
                    {s.num} · {s.tag}
                  </p>
                  <h3 className="mt-title">{s.name}</h3>
                  <p className="sx-p">{s.text}</p>
                </div>
                <div className="mt-doc">
                  <div className="mt-doc-sheet" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div>
                    <p className="sx-k">Deliverable</p>
                    <p className="mt-doc-t">{s.deliverable}</p>
                    <p className="mt-doc-p">{s.deliverableText}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* All four stages as plain content: shown on smaller screens and read by screen readers everywhere. */}
          <ol className="mt-all" role="list">
            {journey.map((j) => (
              <li key={j.id}>
                <p className="sx-k">
                  {j.num} · {j.tag}
                </p>
                <h3 className="mt-title">{j.name}</h3>
                <p className="sx-p">{j.text}</p>
                <div className="mt-doc">
                  <div className="mt-doc-sheet" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div>
                    <p className="sx-k">Deliverable</p>
                    <p className="mt-doc-t">{j.deliverable}</p>
                    <p className="mt-doc-p">{j.deliverableText}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="wrap">
        <div className="mt-terms">
          <p>
            <strong>A free discovery call comes first.</strong> The Audit is the first paid engagement; Diagnose, Design and
            Advise are optional.
          </p>
          <p>
            <strong>Implementation remains entirely client-owned.</strong> Pricing is engagement-based, with scope, deliverables
            and fees agreed through a written proposal.
          </p>
        </div>
      </div>
    </section>
  );
}
