"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Sandbox fisika kecil: tiap keahlian adalah benda bulat bermassa (m ∝ r²)
// dengan gravitasi, tumbukan elastis sebagian, dan bisa diseret lalu dilempar.
// Panel kontrolnya bergaya neumorphic: kenop arah gravitasi, saklar, dan tombol.

const GROUP_COLORS = ["#4d7cff", "#ece8e1", "#ff6a3d", "#9aa0a8", "#b48cff"];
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
  const [energy, setEnergy] = useState(0);
  const energyRef = useRef(null);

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
      const r = small ? Math.max(n.offsetWidth / 2 + 4, 27) : Math.max(n.offsetWidth / 2 + 14, 36);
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
      let ke = 0;
      bodies.current.forEach((b, i) => {
        const n = nodes.current[i];
        if (n) n.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
        ke += 0.5 * b.m * (b.vx * b.vx + b.vy * b.vy);
      });
      if (energyRef.current) energyRef.current.textContent = (ke / 1e9).toFixed(2);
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

  // Seret dan lempar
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
    setEnergy((n) => n + 1);
  }

  // Kenop arah gravitasi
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
    };
    el.addEventListener("pointermove", set);
    el.addEventListener("pointerup", up);
  }
  function knobKey(e) {
    const delta = { ArrowRight: 15, ArrowUp: -15, ArrowLeft: -15, ArrowDown: 15 }[e.key];
    if (delta) {
      e.preventDefault();
      setAngle((a) => (a + delta + 360) % 360);
    }
    if (e.key === "Home") setAngle(90);
  }

  const dirLabel = ["→ kanan", "↘", "↓ bawah", "↙", "← kiri", "↖", "↑ atas", "↗"][Math.round(angle / 45) % 8];

  return (
    <div className="lab">
      <div className="lab__stage" ref={box}>
        <ul className="lab__bodies" aria-label="Daftar keahlian">
          {items.map((it, i) => (
            <li
              key={it.name}
              ref={(n) => (nodes.current[i] = n)}
              className={`ball ${focus >= 0 && focus !== it.gi ? "ball--dim" : ""} ${focus === it.gi ? "ball--hi" : ""}`}
              style={{ "--c": GROUP_COLORS[it.gi % GROUP_COLORS.length] }}
              onPointerDown={(e) => onPointerDown(e, i)}
              data-cursor="seret"
            >
              <span className="ball__dot" aria-hidden="true" />
              <span className="ball__name">{it.name}</span>
              <span className="sr-only"> ({it.group})</span>
            </li>
          ))}
        </ul>
        <p className="lab__hint mono" aria-hidden="true">
          seret &amp; lempar partikel
        </p>
      </div>

      <div className="panel" aria-label="Panel kontrol simulasi" role="group">
        <div className="panel__screen mono" aria-live="polite">
          <div>
            <span>g</span>
            <b>{gravity ? "9.81" : "0.00"}</b>
            <small>m/s²</small>
          </div>
          <div>
            <span>∠</span>
            <b>{String(angle).padStart(3, "0")}°</b>
            <small>{gravity ? dirLabel : "nol-g"}</small>
          </div>
          <div aria-hidden="true">
            <span>Eₖ</span>
            <b ref={energyRef}>0.00</b>
            <small>GJ·sim</small>
          </div>
        </div>

        <div className="panel__row">
          <div className="knob-wrap">
            <div
              ref={knob}
              className={`knob ${gravity ? "" : "knob--off"}`}
              role="slider"
              tabIndex={0}
              aria-label="Arah gravitasi"
              aria-valuemin={0}
              aria-valuemax={359}
              aria-valuenow={angle}
              aria-valuetext={`${angle} derajat`}
              onPointerDown={knobDown}
              onKeyDown={knobKey}
              data-cursor="putar"
            >
              <span className="knob__ticks" aria-hidden="true">
                {Array.from({ length: 24 }, (_, i) => (
                  <i key={i} style={{ "--a": `${i * 15}deg` }} />
                ))}
              </span>
              <span className="knob__cap" style={{ transform: `rotate(${angle}deg)` }}>
                <i />
              </span>
            </div>
            <span className="panel__cap mono">Arah g</span>
          </div>

          <div className="panel__col">
            <button
              type="button"
              role="switch"
              aria-checked={gravity}
              className={`switch ${gravity ? "switch--on" : ""}`}
              onClick={() => setGravity((g) => !g)}
            >
              <span className="switch__track" aria-hidden="true">
                <span className="switch__thumb" />
              </span>
              <span className="mono">Gravitasi</span>
            </button>

            <button type="button" className="neu-btn" onClick={explode}>
              <span className="neu-btn__icon" aria-hidden="true">✳</span>
              <span className="mono">Ledakkan</span>
              {energy > 0 && <span className="neu-btn__badge mono">×{energy}</span>}
            </button>

            <button type="button" className="neu-btn" onClick={() => scatter(true)}>
              <span className="neu-btn__icon" aria-hidden="true">↺</span>
              <span className="mono">Ulangi</span>
            </button>
          </div>
        </div>

        <div className="panel__filters" role="group" aria-label="Sorot kelompok">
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
              <small className="mono">{g.items.length}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
