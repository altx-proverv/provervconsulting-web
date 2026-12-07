"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { stages } from "@/content/site";

export default function Method() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % stages.length;
    else if (e.key === "ArrowLeft") next = (active - 1 + stages.length) % stages.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = stages.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className="method-tabs" role="tablist" aria-label="Our four-stage method" onKeyDown={onKey}>
        {stages.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={i === active}
            aria-controls="method-panel"
            tabIndex={i === active ? 0 : -1}
            className="method-tab"
            onClick={() => setActive(i)}
          >
            <span className="num">{s.n}</span>
            <span className="stage-name">{s.name}</span>
          </button>
        ))}
      </div>

      <div key={stage.id} id="method-panel" role="tabpanel" aria-labelledby={`tab-${stage.id}`} className="method-panel">
        <div>
          <h3 className="h2" style={{ fontSize: "clamp(30px, 3.2vw, 40px)", maxWidth: "16ch" }}>{stage.line}</h3>
          <p className="body" style={{ marginTop: 20 }}>{stage.text}</p>
          {stage.note && <p className="kicker" style={{ marginTop: 16 }}>{stage.note}</p>}
        </div>
        <div className="deliverable">
          <p className="kicker">What you receive</p>
          <p className="h3" style={{ marginTop: 4 }}>{stage.deliverable}</p>
          <ul>
            {stage.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
