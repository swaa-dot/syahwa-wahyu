"use client";

import { useEffect, useRef, useState } from "react";

// Lapisan instrumen tetap: merek, tombol menu, indeks section,
// dan pembacaan posisi gulir, kecepatan, serta waktu berjalan.
export default function Hud({ links }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const yRef = useRef(null);
  const vRef = useRef(null);
  const tRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    let lastY = scrollY;
    let lastT = performance.now();
    let v = 0;
    const start = performance.now();
    let raf = 0;

    function loop(now) {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight || 1;
      const dt = Math.max(now - lastT, 1);
      v += ((Math.abs(y - lastY) / dt) * 1000 - v) * 0.12;
      lastY = y;
      lastT = now;
      const p = y / max;
      if (yRef.current) yRef.current.textContent = p.toFixed(3);
      if (vRef.current) vRef.current.textContent = String(Math.round(v)).padStart(4, "0");
      if (tRef.current) {
        const s = (now - start) / 1000;
        tRef.current.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${(s % 60).toFixed(1).padStart(4, "0")}`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
      document.documentElement.style.setProperty("--scroll-v", Math.min(v / 3000, 1).toFixed(3));
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="hud hud--top">
        <a href="#utama" className="hud__brand" data-magnetic="0.25" aria-label="Kembali ke atas">
          <span className="hud__brand-mark">SW</span>
          <span className="hud__brand-sub mono">lab / portofolio</span>
        </a>

        <button
          type="button"
          className={`menu-btn ${open ? "menu-btn--open" : ""}`}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
          data-magnetic="0.3"
        >
          <span className="menu-btn__text mono">
            <span data-text={open ? "Tutup" : "Menu"}>{open ? "Tutup" : "Menu"}</span>
          </span>
          <span className="menu-btn__icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <nav className="hud-index" aria-label="Indeks section">
        <ol>
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href.slice(1) ? "is-active" : ""}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <em>{l.label}</em>
              </a>
            </li>
          ))}
        </ol>
        <div className="hud-index__track" aria-hidden="true">
          <div className="hud-index__bar" ref={barRef} />
        </div>
      </nav>

      <div className="hud hud--bottom mono" aria-hidden="true">
        <span>
          y <b ref={yRef}>0.000</b>
        </span>
        <span>
          v <b ref={vRef}>0000</b> px/s
        </span>
        <span>
          t <b ref={tRef}>00:00.0</b>
        </span>
      </div>

      <nav id="menu" className={`menu ${open ? "menu--open" : ""}`} inert={!open} aria-hidden={!open} aria-label="Menu utama">
        <ol className="menu__list">
          {links.map((l, i) => (
            <li key={l.href} style={{ "--i": i }}>
              <a href={l.href} onClick={() => setOpen(false)} data-cursor="lompat">
                <span className="mono">§{String(i + 1).padStart(2, "0")}</span>
                <span className="menu__label roll">
                  <span data-text={l.label}>{l.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className="menu__foot mono">Tekan Esc untuk menutup</p>
      </nav>
    </>
  );
}
