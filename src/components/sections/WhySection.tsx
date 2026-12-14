import { reasons } from "@/content/site";
import SectionHead from "./SectionHead";

// Small animated emblems, one per reason (pure SVG + CSS; static for reduced motion).
const EMBLEMS = [
  // Advisory-only alignment: two incentive lines converge into one direction
  <svg key="a" viewBox="0 0 160 90" className="wy-em wy-em-a">
    <path d="M10 20 C60 20 70 45 100 45" className="wy-l" />
    <path d="M10 70 C60 70 70 45 100 45" className="wy-l" />
    <path d="M100 45 L150 45" className="wy-l wy-l-main" />
    <path d="M10 20 C60 20 70 45 100 45" className="wy-flow" />
    <path d="M10 70 C60 70 70 45 100 45" className="wy-flow" />
    <path d="M100 45 L150 45" className="wy-flow" />
    <path d="M141 38 L150 45 L141 52" className="wy-l wy-l-main" />
    <circle cx="10" cy="20" r="4" className="wy-dot" />
    <circle cx="10" cy="70" r="4" className="wy-dot" />
  </svg>,
  // Focused where it matters: rings narrow onto the point of greatest impact
  <svg key="b" viewBox="0 0 160 90" className="wy-em wy-em-b">
    <circle cx="80" cy="45" r="38" className="wy-ring r1" />
    <circle cx="80" cy="45" r="26" className="wy-ring r2" />
    <circle cx="80" cy="45" r="14" className="wy-ring r3" />
    <circle cx="80" cy="45" r="4.5" className="wy-dot" />
    <path d="M80 2v14M80 74v14M37 45h14M109 45h14" className="wy-l" />
  </svg>,
  // Commercial discipline: each stage unlocks only after the one before
  <svg key="c" viewBox="0 0 160 90" className="wy-em wy-em-c">
    <path d="M18 64 H142" className="wy-l" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${30 + i * 33} 0)`} className={`wy-step s${i}`}>
        <rect x="-11" y={52 - i * 11} width="22" height={12 + i * 11} rx="3" />
      </g>
    ))}
  </svg>,
];

export default function WhySection() {
  return (
    <section id="why" className="sx" aria-labelledby="wy-h">
      <div className="wrap">
        <SectionHead
          split
          id="wy-h"
          num="08"
          eyebrow="Why ProVerv"
          title="Objective advisory without operational lock-in."
          lede="Our model keeps incentives aligned: independent recommendations, no long-term dependency, and full ownership with your team."
        />
        <div className="wy-grid">
          {reasons.map((r, i) => (
            <div key={r.name} className="wy-card">
              {EMBLEMS[i]}
              <h3 className="sx-h3">{r.name}</h3>
              <p className="sx-p">{r.text}</p>
            </div>
          ))}
        </div>
        <div className="wy-own">
          <p className="wy-own-t">Your team owns the result.</p>
          <p className="wy-own-p">
            ProVerv does not implement solutions or manage client operations. We audit, diagnose and design, then advise through
            a retainer while your team implements.
          </p>
        </div>
      </div>
    </section>
  );
}
