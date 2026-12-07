"use client";

import { useState } from "react";
import { services } from "@/content/site";

export function prefillAndScroll(fn: string, challenge: string) {
  window.dispatchEvent(new CustomEvent("proverv:prefill", { detail: { fn, challenge } }));
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
}

export default function Services() {
  const [picked, setPicked] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const pick = (id: string) => {
    const next = picked === id ? null : id;
    setPicked(next);
    setOpen(next);
  };

  return (
    <div>
      <p className="h3" id="selector-label">What's slowing you down?</p>
      <p className="small" style={{ marginTop: 4 }}>Pick the closest match to see where we'd start.</p>
      <div className="chips" role="group" aria-labelledby="selector-label">
        {services.map((s) => (
          <button key={s.id} type="button" className="chip" aria-pressed={picked === s.id} onClick={() => pick(s.id)}>
            {s.challenge}
          </button>
        ))}
      </div>

      <div className="svc-list">
        {services.map((s) => {
          const isOpen = open === s.id;
          return (
            <div key={s.id} className="svc" data-match={picked === s.id}>
              <button
                type="button"
                className="svc-head"
                aria-expanded={isOpen}
                aria-controls={`svc-${s.id}`}
                onClick={() => setOpen(isOpen ? null : s.id)}
              >
                <span className="svc-name">{s.name}</span>
                <span className="svc-scope">{s.scope}</span>
                <span className="svc-toggle" aria-hidden="true" />
              </button>
              {isOpen && (
                <div id={`svc-${s.id}`}>
                  <div className="svc-body">
                    <div>
                      <p className="h3" style={{ fontSize: 16 }}>Audit</p>
                      <p>{s.audit}</p>
                    </div>
                    <div>
                      <p className="h3" style={{ fontSize: 16 }}>Diagnose</p>
                      <p>{s.diagnose}</p>
                    </div>
                    <div>
                      <p className="h3" style={{ fontSize: 16 }}>Design</p>
                      <p>{s.design}</p>
                    </div>
                    <div>
                      <p className="h3" style={{ fontSize: 16 }}>Advise</p>
                      <p>{s.advise}</p>
                    </div>
                  </div>
                  <div style={{ padding: picked === s.id ? "0 20px 28px" : "0 0 28px" }}>
                    <button type="button" className="link" style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit" }} onClick={() => prefillAndScroll(s.name, s.challenge)}>
                      Talk to us about {s.name}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
