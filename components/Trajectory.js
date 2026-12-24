"use client";

import { useEffect, useRef } from "react";

// A story line that inks itself in as you scroll, with a star at the tip.
export default function Trajectory({ children }) {
  const wrap = useRef(null);
  const fill = useRef(null);
  const star = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let raf = 0;
    function update() {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
      fill.current.style.transform = `scaleY(${p})`;
      star.current.style.transform = `translateY(${p * r.height}px) rotate(${p * 360}deg)`;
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
    <div className="traj" ref={wrap}>
      <div className="traj__line" aria-hidden="true">
        <i ref={fill} />
        <svg ref={star} viewBox="0 0 32 32">
          <path d="M16 2l3.5 9 9.5-2-6 7.5 6 7.5-9.5-2L16 31l-3.5-9-9.5 2 6-7.5L3 9l9.5 2z" />
        </svg>
      </div>
      <div>{children}</div>
    </div>
  );
}
