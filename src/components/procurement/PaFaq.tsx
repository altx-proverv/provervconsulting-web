"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { pa } from "@/content/procurementAudit";

// Same accordion pattern as the homepage FAQ.
export default function PaFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="fq-list">
      {pa.faq.items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className={`fq-item${on ? " is-open" : ""}`}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`pa-fq-a-${i}`} id={`pa-fq-q-${i}`} onClick={() => setOpen(on ? null : i)}>
                <span className="fq-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="fq-q">{q}</span>
                <span className="fq-plus" aria-hidden="true" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`pa-fq-a-${i}`}
                  role="region"
                  aria-labelledby={`pa-fq-q-${i}`}
                  className="fq-a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
