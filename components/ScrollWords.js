"use client";

import { useEffect, useRef } from "react";

// Words ink in one by one as the paragraph scrolls up the screen.
// Only words whose state changes are touched, and only on scroll.
export default function ScrollWords({ text }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.children];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.classList.add("is-lit"));
      return;
    }
    let raf = 0;
    let lit = 0;
    function update() {
      raf = 0;
      const r = el.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.35;
      const p = Math.min(Math.max((start - r.top) / (start - end + r.height * 0.6), 0), 1);
      const next = Math.round(p * words.length);
      for (; lit < next; lit++) words[lit].classList.add("is-lit");
      for (; lit > next; lit--) words[lit - 1].classList.remove("is-lit");
    }
    const queue = () => (raf ||= requestAnimationFrame(update));
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <p className="sw" ref={ref}>
      {text.split(" ").map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}
