"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import BookButton from "@/components/BookButton";
import { faqs } from "@/content/site";
import SectionHead from "./SectionHead";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="sx is-wash" aria-labelledby="fq-h">
      <div className="wrap fq">
        <div className="fq-side">
          <SectionHead id="fq-h" num="09" eyebrow="Questions" title="Questions, answered." />
          <div className="fq-cta">
            <p className="sx-p">Still deciding? A short call will tell you whether an Audit makes sense.</p>
            <BookButton label="Book a Free Discovery Call" className="btn" />
          </div>
        </div>
        <div className="fq-list">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className={`fq-item${on ? " is-open" : ""}`}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`fq-a-${i}`} id={`fq-q-${i}`} onClick={() => setOpen(on ? null : i)}>
                    <span className="fq-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="fq-q">{f.q}</span>
                    <span className="fq-plus" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`fq-a-${i}`}
                      role="region"
                      aria-labelledby={`fq-q-${i}`}
                      className="fq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
