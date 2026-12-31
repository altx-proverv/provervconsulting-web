"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { capabilities } from "@/content/site";
import { ICONS, MORE_ICONS } from "@/components/ecosystem/icons";
import SectionHead from "./SectionHead";

// Interactive explorer of the ten consulting areas (final deck, slides 6–9).
export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = capabilities[active];

  // The hero's "View <area>" link and #area-<id> URLs open the matching area here,
  // then scroll to it: the section on desktop, the selected tab on mobile.
  useEffect(() => {
    const scrollToArea = (i: number) => {
      const mobile = window.innerWidth < 1024;
      const el = mobile ? tabs.current[i] : document.getElementById("services");
      if (!el) return;
      const target = () => el.getBoundingClientRect().top + window.scrollY - (mobile ? 104 : 88);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: { immediate?: boolean; duration?: number }) => void } }).__lenis;
      if (lenis) lenis.scrollTo(target(), { duration: 1.1 });
      else window.scrollTo(0, target());
      // Layout can shift while content above reveals: settle on the final position.
      window.setTimeout(() => {
        const off = el.getBoundingClientRect().top - (mobile ? 104 : 88);
        if (Math.abs(off) > 24) {
          if (lenis) lenis.scrollTo(target(), { duration: 0.5 });
          else window.scrollTo(0, target());
        }
      }, 1300);
    };
    const pick = (id: string) => {
      const i = capabilities.findIndex((x) => x.id === id);
      if (i < 0) return;
      setActive(i);
      requestAnimationFrame(() => scrollToArea(i));
    };
    const onPick = (e: Event) => pick((e as CustomEvent<string>).detail);
    window.addEventListener("pv:select-area", onPick);
    const m = window.location.hash.match(/^#area-(.+)$/);
    if (m) pick(m[1]);
    return () => window.removeEventListener("pv:select-area", onPick);
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = capabilities.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i + n - 1) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section id="services" className="sx" aria-labelledby="sv-h">
      <div className="wrap">
        <SectionHead
          split
          id="sv-h"
          num="06"
          eyebrow="Consulting areas"
          title="Ten functions. One focus at a time."
          lede="Each engagement focuses on one function or workflow: the one you prioritize, or the one the Audit identifies. Explore what we assess and deliver in each."
        />

        <div className="sv">
          <div className="sv-list" role="tablist" aria-label="Consulting areas" aria-orientation="vertical">
            {capabilities.map((cap, i) => (
              <button
                key={cap.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`sv-tab-${cap.id}`}
                aria-selected={active === i}
                aria-controls="sv-panel"
                tabIndex={active === i ? 0 : -1}
                className={`sv-tab${active === i ? " is-on" : ""}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="sv-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{ICONS[cap.id]}</svg>
                </span>
                <span className="sv-n">{cap.num}</span>
                <span className="sv-name">{cap.name}</span>
              </button>
            ))}
          </div>

          <div id="sv-panel" role="tabpanel" aria-labelledby={`sv-tab-${c.id}`} className="sv-panel">
            <span key={`scan-${c.id}`} className="sv-scan" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="sv-head">
                  <span className="sv-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24">{ICONS[c.id]}</svg>
                  </span>
                  <div>
                    <p className="sx-k">Consulting area {c.num} / 10</p>
                    <h3 className="sv-title">{c.name}</h3>
                  </div>
                </div>
                <p className="sv-summary">{c.summary}</p>
                <dl className="sv-rows">
                  {[
                    { k: "We assess", v: c.assesses, icon: MORE_ICONS.audit },
                    { k: "The Audit covers", v: c.audits, icon: MORE_ICONS.diagnose },
                    { k: "We deliver", v: c.delivers, icon: MORE_ICONS.design },
                  ].map((r, n) => (
                    <motion.div
                      key={r.k}
                      className="sv-row"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + n * 0.07, duration: 0.3 }}
                    >
                      <dt>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          {r.icon}
                        </svg>
                        {r.k}
                      </dt>
                      <dd>{r.v}</dd>
                    </motion.div>
                  ))}
                </dl>
                <a href="#book" className="link sv-cta">
                  Discuss {c.name}
                </a>
                {c.landing && (
                  <a href={c.landing.href} className="link sv-cta sv-landing">
                    {c.landing.label}
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
