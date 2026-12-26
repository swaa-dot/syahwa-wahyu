"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Small physics toy: each skill is a ball whose mass grows with its size. Balls fall,
// bounce, and can be dragged and thrown. The panel controls gravity and sets off a blast.

const GROUP_COLORS = ["#ff3d3d", "#ffd21e", "#5fd4ff", "#3fd68f"];
const G = 2200; // px/s²
const WALL_E = 0.55;
const BODY_E = 0.7;

export default function ParticleLab({ skills }) {
  const box = useRef(null);
  const nodes = useRef([]);
  const bodies = useRef([]);
  const state = useRef({ gravity: true, angle: 90, running: false });
  const [gravity, setGravity] = useState(true);
  const [angle, setAngle] = useState(90);
  const [focus, setFocus] = useState(-1);
  const [boom, setBoom] = useState(0);

  const items = skills.flatMap((g, gi) => g.items.map((name) => ({ name, group: g.group, gi })));

  useEffect(() => {
    state.current.gravity = gravity;
    state.current.angle = angle;
  }, [gravity, angle]);

  const scatter = useCallback((fromTop) => {
    const el = box.current;
    if (!el) return;
    const W = el.clientWidth;
    bodies.current.forEach((b, i) => {
      b.x = b.r + Math.random() * (W - b.r * 2);
      b.y = fromTop ? -b.r - i * 40 - Math.random() * 80 : el.clientHeight / 2;
      b.vx = (Math.random() - 0.5) * 300;
      b.vy = fromTop ? 0 : (Math.random() - 0.5) * 300;
    });
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const small = el.clientWidth < 600;
    bodies.current = nodes.current.map((n) => {
      const r = small ? Math.max(n.offsetWidth / 2 + 2, 27) : Math.max(n.offsetWidth / 2 + 10, 38);
      n.style.width = n.style.height = `${r * 2}px`;
      return { x: 0, y: 0, vx: 0, vy: 0, r, m: r * r, drag: false };
    });
    scatter(true);

    function step(dt) {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const { gravity: on, angle: deg } = state.current;
      const rad = (deg * Math.PI) / 180;
      const gx = on ? Math.cos(rad) * G : 0;
      const gy = on ? Math.sin(rad) * G : 0;
      const list = bodies.current;

      for (const b of list) {
        if (b.drag) continue;
        b.vx += gx * dt;
        b.vy += gy * dt;
        if (!on) {
          b.vx += (Math.random() - 0.5) * 18;
          b.vy += (Math.random() - 0.5) * 18;
        }
        const damp = on ? 0.999 : 0.992;
        b.vx *= damp;
        b.vy *= damp;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        const allowTop = on && gy > 0 ? -400 : b.r;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * WALL_E; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * WALL_E; }
        if (b.y < allowTop) { b.y = allowTop; b.vy = Math.abs(b.vy) * WALL_E; }
        if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * WALL_E; }
      }

      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i];
          const b = list[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const min = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2);
          const nx = dx / d;
          const ny = dy / d;
          const overlap = min - d;
          const ia = a.drag ? 0 : 1 / a.m;
          const ib = b.drag ? 0 : 1 / b.m;
          const sum = ia + ib || 1;
          a.x -= nx * overlap * (ia / sum);
          a.y -= ny * overlap * (ia / sum);
          b.x += nx * overlap * (ib / sum);
          b.y += ny * overlap * (ib / sum);
          const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (vn < 0) {
            const jImp = (-(1 + BODY_E) * vn) / sum;
            a.vx -= jImp * ia * nx;
            a.vy -= jImp * ia * ny;
            b.vx += jImp * ib * nx;
            b.vy += jImp * ib * ny;
          }
        }
      }
    }

    function draw() {
      bodies.current.forEach((b, i) => {
        const n = nodes.current[i];
        if (n) n.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
      });
    }

    if (reduce) for (let i = 0; i < 1500; i++) step(1 / 120);

    let raf = 0;
    let last = performance.now();
    function loop(now) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      for (let s = 0; s < 3; s++) step(dt / 3);
      draw();
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    }, { threshold: 0.15 });
    io.observe(el);
    draw();

    const ro = new ResizeObserver(() => draw());
    ro.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [scatter]);

  // Drag and throw
  function onPointerDown(e, i) {
    const b = bodies.current[i];
    if (!b) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = box.current.getBoundingClientRect();
    const off = { x: e.clientX - rect.left - b.x, y: e.clientY - rect.top - b.y };
    let lx = e.clientX;
    let ly = e.clientY;
    let lt = performance.now();
    b.drag = true;
    const node = e.currentTarget;
    node.classList.add("is-grab");

    function move(ev) {
      const now = performance.now();
      const dt = Math.max((now - lt) / 1000, 1 / 240);
      b.vx = (ev.clientX - lx) / dt;
      b.vy = (ev.clientY - ly) / dt;
      lx = ev.clientX;
      ly = ev.clientY;
      lt = now;
      b.x = ev.clientX - rect.left - off.x;
      b.y = ev.clientY - rect.top - off.y;
    }
    function up() {
      b.drag = false;
      const max = 2400;
      b.vx = Math.max(-max, Math.min(max, b.vx));
      b.vy = Math.max(-max, Math.min(max, b.vy));
      node.classList.remove("is-grab");
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up);
      node.removeEventListener("pointercancel", up);
    }
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up);
  }

  function explode() {
    const el = box.current;
    if (!el) return;
    const cx = el.clientWidth / 2;
    const cy = el.clientHeight * 0.75;
    for (const b of bodies.current) {
      const dx = b.x - cx;
      const dy = b.y - cy;
      const d = Math.hypot(dx, dy) || 1;
      const f = 1600 + Math.random() * 900;
      b.vx += (dx / d) * f;
      b.vy += (dy / d) * f - 900;
    }
    setBoom((n) => n + 1);
  }

  // Gravity direction dial
  const knob = useRef(null);
  function knobDown(e) {
    e.preventDefault();
    const el = knob.current;
    el.setPointerCapture(e.pointerId);
    const set = (ev) => {
      const r = el.getBoundingClientRect();
      const a = (Math.atan2(ev.clientY - (r.top + r.height / 2), ev.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
      setAngle(Math.round((a + 360) % 360));
    };
    set(e);
    const up = () => {
      el.removeEventListener("pointermove", set);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", set);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }
  function knobKey(e) {
    const delta = { ArrowRight: 15, ArrowUp: -15, ArrowLeft: -15, ArrowDown: 15 }[e.key];
    if (delta) {
      e.preventDefault();
      setAngle((a) => (a + delta + 360) % 360);
    }
    if (e.key === "Home") setAngle(90);
  }

  const dirLabel = ["right", "down right", "down", "down left", "left", "up left", "up", "up right"][Math.round(angle / 45) % 8];

  return (
    <div className="lab" data-reveal>
      <div className="lab__stage frame" ref={box}>
        <ul aria-label="Skills">
          {items.map((it, i) => (
            <li
              key={it.name}
              ref={(n) => {
                nodes.current[i] = n;
              }}
              className={`ball ${focus >= 0 && focus !== it.gi ? "ball--dim" : ""}`}
              style={{ "--c": GROUP_COLORS[it.gi % GROUP_COLORS.length] }}
              onPointerDown={(e) => onPointerDown(e, i)}
              data-cursor="Throw me"
            >
              {it.name}
              <span className="sr-only"> ({it.group})</span>
            </li>
          ))}
        </ul>
        {boom > 0 && (
          <span className="boom" key={boom} aria-hidden="true">
            Boom!
          </span>
        )}
      </div>

      <div className="panel frame" aria-label="Playground controls" role="group">
        <div className="panel__dial">
          <div
            ref={knob}
            className={`knob ${gravity ? "" : "knob--off"}`}
            role="slider"
            tabIndex={0}
            aria-label="Gravity direction"
            aria-valuemin={0}
            aria-valuemax={359}
            aria-valuenow={angle}
            aria-valuetext={dirLabel}
            onPointerDown={knobDown}
            onKeyDown={knobKey}
          >
            <svg viewBox="0 0 100 100" style={{ transform: `rotate(${angle}deg)` }} aria-hidden="true">
              <path d="M22 40h30V24l32 26-32 26V60H22z" />
            </svg>
          </div>
          <span>{gravity ? `Falling ${dirLabel}` : "Zero gravity"}</span>
        </div>

        <div className="panel__col">
          <button type="button" role="switch" aria-checked={gravity} className="switch" onClick={() => setGravity((g) => !g)}>
            Gravity
            <i aria-hidden="true" />
          </button>
          <button type="button" className="btn btn--red" onClick={explode}>
            Blast
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => scatter(true)}>
            Drop again
          </button>
        </div>

        <div className="panel__filters" role="group" aria-label="Highlight a group">
          {skills.map((g, gi) => (
            <button
              type="button"
              key={g.group}
              className="chip"
              aria-pressed={focus === gi}
              onClick={() => setFocus(focus === gi ? -1 : gi)}
              style={{ "--c": GROUP_COLORS[gi % GROUP_COLORS.length] }}
            >
              <i aria-hidden="true" />
              {g.group}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
