"use client";

import { useEffect, useRef } from "react";

// Setiap kata menyala bertahap sesuai posisi gulir paragraf di layar.
export default function ScrollWords({ text, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll(".sw__w"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.style.setProperty("--lit", 1));
      return;
    }
    let raf = 0;
    let active = false;
    function update() {
      const r = el.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.3;
      const p = Math.min(Math.max((start - r.top) / (start - end + r.height * 0.6), 0), 1);
      const n = words.length;
      words.forEach((w, i) => {
        const local = Math.min(Math.max(p * n - i, 0), 1);
        w.style.setProperty("--lit", local.toFixed(3));
      });
      if (active) raf = requestAnimationFrame(update);
    }
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (active) raf = requestAnimationFrame(update);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p className={`sw ${className}`} ref={ref}>
      {text.split(" ").map((w, i) => (
        <span className="sw__w" key={i}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
