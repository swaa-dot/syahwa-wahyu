"use client";

import { useEffect, useRef } from "react";

// Kursor berbentuk crosshair dengan pembacaan koordinat, label kontekstual
// dari atribut data-cursor, dan efek magnet untuk elemen [data-magnetic].
// Juga mengamati elemen [data-reveal] agar muncul saat masuk layar.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const coords = useRef(null);

  // Reveal saat gulir (berjalan di semua perangkat)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;
    let magnet = null;

    function onMove(e) {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (coords.current) {
        coords.current.textContent = `${String(Math.round(pos.x)).padStart(4, "0")} · ${String(Math.round(pos.y)).padStart(4, "0")}`;
      }
      if (magnet && !reduce) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const s = Number(magnet.dataset.magnetic) || 0.35;
        magnet.style.transform = `translate(${dx * s}px, ${dy * s}px)`;
      }
    }

    function onOver(e) {
      const target = e.target.closest("a, button, [data-cursor], input, textarea, [role=tab]");
      const mag = e.target.closest("[data-magnetic]");
      if (mag !== magnet) {
        if (magnet) magnet.style.transform = "";
        magnet = mag;
      }
      const el = ring.current;
      if (!el) return;
      el.classList.toggle("cursor__ring--hover", !!target);
      const text = target?.closest("[data-cursor]")?.dataset.cursor || "";
      el.classList.toggle("cursor__ring--label", !!text);
      if (label.current) label.current.textContent = text;
      el.classList.toggle("cursor__ring--text", !!e.target.closest("input, textarea"));
    }

    function onDown() {
      ring.current?.classList.add("cursor__ring--down");
    }
    function onUp() {
      ring.current?.classList.remove("cursor__ring--down");
    }
    function onLeave() {
      root.classList.add("cursor-out");
    }
    function onEnter() {
      root.classList.remove("cursor-out");
    }

    function loop() {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__ring" ref={ring}>
        <span className="cursor__label mono" ref={label} />
        <span className="cursor__coords mono" ref={coords} />
      </div>
      <div className="cursor__dot" ref={dot} />
    </div>
  );
}
