"use client";

import { useEffect, useRef, useState } from "react";
import StarTabs from "./StarTabs";

// Kurva Lissajous: x = sin(a·t + δ), y = sin(b·t). Tiap proyek punya parameter sendiri.
function lissajous(a, b, delta) {
  let d = "";
  for (let i = 0; i <= 400; i++) {
    const t = (i / 400) * Math.PI * 2;
    const x = 100 + 84 * Math.sin(a * t + delta);
    const y = 100 + 84 * Math.sin(b * t);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + "Z";
}

const CURVES = [
  [3, 2, Math.PI / 2],
  [5, 4, Math.PI / 4],
  [3, 4, Math.PI / 3],
  [1, 2, Math.PI / 4],
  [5, 6, Math.PI / 2],
];

function Plot({ index, className = "" }) {
  const [a, b, delta] = CURVES[index % CURVES.length];
  return (
    <svg viewBox="0 0 200 200" className={`plot ${className}`} aria-hidden="true">
      <g className="plot__grid">
        {[40, 80, 120, 160].map((v) => (
          <g key={v}>
            <line x1={v} y1="10" x2={v} y2="190" />
            <line x1="10" y1={v} x2="190" y2={v} />
          </g>
        ))}
      </g>
      <path d={lissajous(a, b, delta)} pathLength="1" className="plot__curve" />
      <text x="12" y="186" className="plot__eq">
        a={a} b={b} δ=π/{Math.round(Math.PI / delta)}
      </text>
    </svg>
  );
}

export default function ProjectList({ projects }) {
  const [hover, setHover] = useState(-1);
  const [open, setOpen] = useState(-1);
  const card = useRef(null);

  // Kartu pratinjau mengikuti kursor dengan pegas dan kemiringan sesuai kecepatan
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = { x: innerWidth / 2, y: innerHeight / 2 };
    const c = { ...p };
    const v = { x: 0, y: 0 };
    let raf = 0;
    const onMove = (e) => {
      p.x = e.clientX;
      p.y = e.clientY;
    };
    const loop = () => {
      const k = reduce ? 1 : 0.09;
      const damp = reduce ? 0 : 0.72;
      v.x = v.x * damp + (p.x - c.x) * k;
      v.y = v.y * damp + (p.y - c.y) * k;
      c.x += v.x;
      c.y += v.y;
      const rot = Math.max(-14, Math.min(14, v.x * 0.6));
      if (card.current) {
        card.current.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(40px, -50%) rotate(${rot}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  const shown = projects[hover];

  return (
    <div className="plist" onPointerLeave={() => setHover(-1)}>
      <div className="plist__head mono" aria-hidden="true">
        <span>Kode</span>
        <span>Eksperimen</span>
        <span>Status</span>
        <span>Medium</span>
      </div>

      <ol>
        {projects.map((p, i) => {
          const isOpen = open === i;
          const panelId = `proj-${p.slug}`;
          return (
            <li key={p.slug} className={`prow ${isOpen ? "prow--open" : ""}`} data-reveal style={{ "--d": `${i * 0.06}s` }}>
              <h3 className="prow__h">
                <button
                  type="button"
                  className="prow__btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  onPointerEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  data-cursor={isOpen ? "tutup" : "buka"}
                >
                  <span className="prow__code mono">
                    EXP/{String(i + 1).padStart(2, "0")}
                    {p.kind && <em className="prow__kind">{p.kind}</em>}
                  </span>
                  <span className="prow__title roll">
                    <span data-text={p.title}>{p.title}</span>
                  </span>
                  <span className="prow__status mono">
                    <i className={p.status === "Selesai" ? "is-done" : "is-live"} /> {p.status}
                  </span>
                  <span className="prow__stack mono">{p.stack.slice(0, 3).join(" · ")}</span>
                  <span className="prow__toggle" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
              </h3>

              <div id={panelId} className="prow__panel" role="region" aria-label={`Detail ${p.title}`} inert={!isOpen}>
                <div className="prow__panel-inner">
                  <div className="prow__aside">
                    <Plot index={i} className="plot--inline" />
                    <p className="prow__summary">{p.summary}</p>
                    <ul className="tags" aria-label="Teknologi">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    {(p.links.live || p.links.repo) && (
                      <p className="prow__links">
                        {p.links.live && (
                          <a href={p.links.live} rel="noopener noreferrer" target="_blank" className="link-arrow">
                            Lihat situs <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {p.links.repo && (
                          <a href={p.links.repo} rel="noopener noreferrer" target="_blank" className="link-arrow">
                            Kode sumber <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                  <StarTabs star={p.star} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className={`pcard ${shown && open !== hover ? "pcard--on" : ""}`} ref={card} aria-hidden="true">
        {projects.map((p, i) => (
          <div key={p.slug} className={`pcard__slide ${hover === i ? "is-on" : ""}`}>
            <Plot index={i} />
            <p className="pcard__sum">{p.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
