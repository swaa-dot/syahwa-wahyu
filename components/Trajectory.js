"use client";

import { useEffect, useRef } from "react";

// Garis lintasan berbentuk gelombang yang tergambar mengikuti gulir,
// dengan "partikel" di ujungnya.
export default function Trajectory({ children }) {
  const wrap = useRef(null);
  const path = useRef(null);
  const dot = useRef(null);
  const svg = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    const p = path.current;
    if (!el || !p) return;
    let raf = 0;
    let len = 0;
    let active = false;

    function build() {
      if (!svg.current) return;
      const h = el.offsetHeight;
      svg.current.setAttribute("viewBox", `0 0 60 ${h}`);
      svg.current.style.height = `${h}px`;
      let d = "M30 0";
      for (let y = 0; y <= h; y += 6) d += ` L${(30 + Math.sin(y / 38) * 18 * Math.exp(-y / (h * 1.4))).toFixed(1)} ${y}`;
      p.setAttribute("d", d);
      len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
    }

    function update() {
      const r = el.getBoundingClientRect();
      const prog = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1);
      p.style.strokeDashoffset = `${len * (1 - prog)}`;
      const pt = p.getPointAtLength(len * prog);
      if (dot.current) dot.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      if (active) raf = requestAnimationFrame(update);
    }

    build();
    update();
    const ro = new ResizeObserver(() => {
      build();
      update();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (active) raf = requestAnimationFrame(update);
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="traj" ref={wrap}>
      <svg className="traj__svg" ref={svg} aria-hidden="true" preserveAspectRatio="none">
        <path ref={path} className="traj__path" />
        <g ref={dot}>
          <circle r="9" className="traj__halo" />
          <circle r="4" className="traj__dot" />
        </g>
      </svg>
      <div className="traj__items">{children}</div>
    </div>
  );
}
