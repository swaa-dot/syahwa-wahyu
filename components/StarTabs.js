"use client";

import { useId, useState } from "react";

const TABS = [
  { key: "situation", label: "Situation", short: "S" },
  { key: "task", label: "Task", short: "T" },
  { key: "action", label: "Action", short: "A" },
  { key: "result", label: "Result", short: "R" },
];

export default function StarTabs({ star }) {
  const [active, setActive] = useState(0);
  const uid = useId();

  function onKeyDown(e) {
    const n = TABS.length;
    let next = null;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      document.getElementById(`${uid}-tab-${next}`)?.focus();
    }
  }

  return (
    <div className="star" style={{ "--active": active }}>
      <div role="tablist" aria-label="Penjelasan STAR" className="star__tabs" onKeyDown={onKeyDown}>
        <span className="star__pill" aria-hidden="true" />
        {TABS.map((t, i) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            id={`${uid}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="star__tab"
            onClick={() => setActive(i)}
          >
            <span className="star__short serif-i" aria-hidden="true">{t.short}</span>
            <span className="star__label mono">{t.label}</span>
          </button>
        ))}
      </div>

      {TABS.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${uid}-panel-${i}`}
          aria-labelledby={`${uid}-tab-${i}`}
          hidden={active !== i}
          className="star__panel"
        >
          {Array.isArray(star[t.key]) ? (
            <ol>
              {star[t.key].map((line, j) => (
                <li key={j} style={{ "--i": j }}>
                  {line}
                </li>
              ))}
            </ol>
          ) : (
            <p>{star[t.key]}</p>
          )}
        </div>
      ))}
    </div>
  );
}
