"use client";

import { useEffect, useState } from "react";

// Osilasi teredam: y = A·e^(-x/τ)·sin(ωx). Digambar sesuai persentase muat.
function dampedPath() {
  const w = 600;
  const h = 120;
  let d = "";
  for (let i = 0; i <= 240; i++) {
    const x = (i / 240) * w;
    const y = h / 2 - 48 * Math.exp(-x / 220) * Math.sin(x / 14);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

const PATH = dampedPath();

const STEPS = [
  [0, "Menghitung konstanta"],
  [30, "Memuat medan partikel"],
  [65, "Mengkalibrasi instrumen"],
  [96, "Siap"],
];

export default function Loader() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState("run"); // run -> exit -> gone

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = reduce ? 250 : 1900;
    const start = performance.now();
    let ready = false;
    let raf = 0;
    let finished = false;

    const loaded = new Promise((r) =>
      document.readyState === "complete" ? r() : addEventListener("load", r, { once: true })
    );
    Promise.all([loaded, document.fonts?.ready]).then(() => (ready = true));

    function finish() {
      if (finished) return;
      finished = true;
      setPct(100);
      setPhase("exit");
      root.classList.add("is-ready");
      window.dispatchEvent(new Event("lab:ready"));
      setTimeout(() => setPhase("gone"), reduce ? 50 : 1300);
    }

    function tick(now) {
      // Timestamp rAF bisa sedikit lebih kecil dari `start`, jadi dijepit ke 0.
      const t = Math.min(Math.max((now - start) / minDuration, 0), 1);
      const target = ready ? t : Math.min(t, 0.88);
      setPct(Math.round((1 - Math.pow(1 - target, 3)) * 100));
      if (target >= 1) return finish();
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    const safety = setTimeout(finish, 6000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, []);

  if (phase === "gone") return null;

  const label = ([...STEPS].reverse().find(([at]) => pct >= at) || STEPS[0])[1];

  return (
    <div className={`loader ${phase === "exit" ? "loader--exit" : ""}`} role="status" aria-live="polite">
      <div className="loader__panel loader__panel--a" />
      <div className="loader__panel loader__panel--b" />
      <div className="loader__inner">
        <div className="loader__top mono">
          <span>SW / LAB</span>
          <span>osilator teredam · τ = 220</span>
        </div>

        <svg className="loader__wave" viewBox="0 0 600 120" aria-hidden="true">
          <line x1="0" y1="60" x2="600" y2="60" className="loader__axis" />
          <path d={PATH} pathLength="1" style={{ strokeDashoffset: 1 - pct / 100 }} />
        </svg>

        <div className="loader__bottom">
          <p className="loader__label mono">
            <span className="loader__blink" /> {label}
          </p>
          <p className="loader__count" aria-label={`${pct} persen`}>
            {String(pct).padStart(3, "0")}
            <span>%</span>
          </p>
        </div>
      </div>
    </div>
  );
}
