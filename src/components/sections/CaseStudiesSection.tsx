"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { caseStudies } from "@/content/site";
import SectionHead from "./SectionHead";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Case studies as expandable cards, in the ProVerv case study template format.
export default function CaseStudiesSection() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".cs-num").forEach((el) => {
        const from = Number(el.dataset.from);
        const to = Number(el.dataset.to);
        const dec = Number(el.dataset.dec || 0);
        const o = { v: from };
        gsap.to(o, {
          v: to,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = o.v.toFixed(dec);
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
          lede="One problem, one function and a whole operation. Open a case to see the context, challenge, approach and measured impact. Client names are withheld."
        />
        <ul className="cs-list" role="list">
          {caseStudies.map((c) => {
            const isOpen = open === c.id;
            const panelId = `cs-panel-${c.id}`;
            return (
              <li key={c.id} className={`cs-item${isOpen ? " is-open" : ""}`}>
                <div className="cs-head">
                  <div className="cs-head-main">
                    <p className="sx-k">{c.level}</p>
                    <h3 className="cs-title">{c.title}</h3>
                    <p className="cs-headline">{c.headline}</p>
                    <ul className="cs-tags" role="list">
                      {c.snapshot
                        .filter((x) => x.label === "Function" || x.label === "Duration")
                        .map((x) => (
                          <li key={x.label}>
                            <span>{x.label}</span>
                            {x.value}
                          </li>
                        ))}
                    </ul>
                  </div>
                  {c.metric && (
                    <div className="cs-metric">
                      <p className="cs-big">
                        <span className="cs-from">{c.metric.from.toFixed(c.metric.decimals ?? 0)}%</span>
                        <span className="cs-arrow" aria-hidden="true">→</span>
                        <span className="cs-num" data-from={c.metric.from} data-to={c.metric.to} data-dec={0}>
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
                  {c.stat && (
                    <div className="cs-metric cs-stat">
                      <p className="cs-stat-v">{c.stat.value}</p>
                      <p className="cs-metric-l">{c.stat.label}</p>
                    </div>
                  )}
                  <button
                    type="button"
                    className="cs-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : c.id)}
                  >
                    {isOpen ? "Close case study" : "Read the case study"}
                    <span className="cs-plus" aria-hidden="true" />
                  </button>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="panel"
                      id={panelId}
                      role="region"
                      aria-label={`${c.title}: full case study`}
                      className="cs-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="cs-body">
                        <aside className="cs-snap">
                          <p className="cs-sec">Snapshot</p>
                          <dl>
                            {c.snapshot.map((x) => (
                              <div key={x.label}>
                                <dt>{x.label}</dt>
                                <dd>{x.value}</dd>
                              </div>
                            ))}
                          </dl>
                        </aside>
                        <div className="cs-main">
                          <div className="cs-block">
                            <p className="cs-sec">Context</p>
                            <p>{c.context}</p>
                          </div>
                          <div className="cs-block">
                            <p className="cs-sec">Challenge</p>
                            <p>{c.challenge}</p>
                            <div className="cs-table-wrap">
                              <table className="cs-table">
                                <thead>
                                  <tr>
                                    <th scope="col">Baseline metric</th>
                                    <th scope="col">Value</th>
                                    <th scope="col">How it was measured</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {c.baseline.map((r) => (
                                    <tr key={r.metric}>
                                      <th scope="row">{r.metric}</th>
                                      <td>{r.value}</td>
                                      <td>{r.how}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                          <div className="cs-block">
                            <p className="cs-sec">Approach</p>
                            <ol className="cs-steps" role="list">
                              {c.approach.map((a) => (
                                <li key={a.stage}>
                                  <span>{a.stage}</span>
                                  <p>{a.text}</p>
                                </li>
                              ))}
                            </ol>
                          </div>
                          <div className="cs-block">
                            <p className="cs-sec">Impact</p>
                            <div className="cs-table-wrap">
                              <table className="cs-table">
                                <thead>
                                  <tr>
                                    <th scope="col">Metric</th>
                                    <th scope="col">Before</th>
                                    <th scope="col">After</th>
                                    <th scope="col">Change</th>
                                    <th scope="col">Period</th>
                                    <th scope="col">Verified or projected</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {c.impact.map((r) => (
                                    <tr key={r.metric}>
                                      <th scope="row">{r.metric}</th>
                                      <td>{r.before}</td>
                                      <td>{r.after}</td>
                                      <td className="is-change">{r.change}</td>
                                      <td>{r.period}</td>
                                      <td>{r.status}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            {c.impactNote && <p className="cs-note">{c.impactNote}</p>}
                          </div>
                          <div className="cs-block">
                            <p className="cs-sec">What the client owns now</p>
                            <p>{c.owns}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
