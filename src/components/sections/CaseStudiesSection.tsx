"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { caseStudies } from "@/content/site";
import SectionHead from "./SectionHead";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function CaseStudiesSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".cs-num").forEach((el) => {
        const from = Number(el.dataset.from);
        const to = Number(el.dataset.to);
        const o = { v: from };
        gsap.to(o, {
          v: to,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        });
        gsap.fromTo(
          el.closest(".cs-metric")!.querySelector(".cs-bar-fill"),
          { scaleX: from / 100 },
          { scaleX: to / 100, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="case-studies" ref={root} className="sx is-wash" aria-labelledby="cs-h">
      <div className="wrap">
        <SectionHead
          split
          id="cs-h"
          num=""
          eyebrow="Case studies"
          title="Work at three levels."
          lede="A whole operation, one function, and one specific problem. Client names are withheld."
        />
        <div className="cs-grid">
          {caseStudies.map((c) => (
            <article key={c.title} className={`cs-card${c.metric ? " has-metric" : ""}`}>
              <p className="sx-k">{c.level}</p>
              <h3 className="cs-title">{c.title}</h3>
              {c.metric && (
                <div className="cs-metric">
                  <p className="cs-big">
                    <span className="cs-from">{c.metric.from}%</span>
                    <span className="cs-arrow" aria-hidden="true">→</span>
                    <span className="cs-num" data-from={c.metric.from} data-to={c.metric.to}>
                      {c.metric.to}
                    </span>
                    <span className="cs-unit">{c.metric.unit}</span>
                  </p>
                  <div className="cs-bar" aria-hidden="true">
                    <span className="cs-bar-fill" />
                  </div>
                  <p className="cs-metric-l">{c.metric.label}</p>
                </div>
              )}
              <dl className="cs-dl">
                <dt>Client</dt>
                <dd>{c.client}</dd>
                <dt>Challenge</dt>
                <dd>{c.challenge}</dd>
                <dt>What we did</dt>
                <dd>{c.work}</dd>
                <dt>Results</dt>
                <dd>
                  <ul>
                    {c.results.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </dd>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
