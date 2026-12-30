"use client";

import { useEffect, useRef, useState } from "react";
import { flow } from "@/data/site";

const ink = { stroke: "var(--ink)", strokeWidth: 5, strokeLinejoin: "round" };

// Top face of each layer, in the same order as `flow`.
const FACES = [
  <>
    <rect width="300" height="220" fill="#1677ff" />
    <path d="M118 80h40v70h32" fill="none" {...ink} />
    <path d="M28 40h90v92H28zM190 92h82v92h-82z" fill="#fff" {...ink} />
    <path d="M28 40h90v26H28zM190 92h82v26h-82z" fill="#ffd21e" {...ink} />
    <path d="M42 86h58M42 108h40M204 138h52M204 160h36" {...ink} />
  </>,
  <>
    <rect width="300" height="220" fill="#ffd21e" />
    <path d="M112 44c-34 0-16 66-46 66 30 0 12 66 46 66M188 44c34 0 16 66 46 66-30 0-12 66-46 66" fill="none" {...ink} strokeWidth="14" strokeLinecap="round" />
    <path d="M128 110h.1M150 110h.1M172 110h.1" {...ink} strokeWidth="14" strokeLinecap="round" />
  </>,
  <>
    <rect width="300" height="220" fill="#fff" />
    <path d="M0 0h300v42H0z" fill="#12142b" />
    <path d="M24 62h74v28H24z" fill="#ff3d3d" {...ink} />
    <path d="M24 112h252M24 146h252M24 180h252M112 112v68M200 112v68" fill="none" {...ink} />
    <path d="M116 76h160" {...ink} />
  </>,
];

// The build order told while scrolling: each step puts its layer on the stack.
// The stack can be dragged or turned, and the numbers on it jump to their step.
export default function BuildStory() {
  const [active, setActive] = useState(0);
  const [built, setBuilt] = useState(0);
  const [view, setView] = useState({ x: 58, z: -38 });
  const [drag, setDrag] = useState(false);
  const steps = useRef(null);
  const last = useRef(null);

  useEffect(() => {
    const items = [...steps.current.children];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.indexOf(e.target);
          setActive(i);
          setBuilt((b) => Math.max(b, i));
        }),
      { rootMargin: "-60% 0px -39% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function onDown(e) {
    if (e.target.closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = { x: e.clientX, y: e.clientY };
    setDrag(true);
  }
  function onMove(e) {
    if (!last.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setView((v) => ({ x: Math.min(Math.max(v.x - dy * 0.3, 35), 72), z: v.z - dx * 0.4 }));
  }
  function onUp() {
    last.current = null;
    setDrag(false);
  }

  return (
    <section className="section build" aria-labelledby="build-title">
      <h2 id="build-title" className="build__title">
        How a feature gets built
      </h2>
      <div className="build__grid">
        <div className="build__stage">
          <div
            className={`stack ${drag ? "stack--drag" : ""}`}
            style={{ "--rx": `${view.x}deg`, "--rz": `${view.z}deg` }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            data-cursor="Drag to turn"
          >
            <div className="stack__body">
              {flow.map((f, i) => (
                <div
                  key={f.step}
                  className={`layer ${i <= built ? "layer--in" : ""}`}
                  style={{ "--i": i, "--z":`${i * 46 + (i > active ? 60 : 0)}px` }}
                >
                  <i />
                  <i />
                  <i />
                  <svg viewBox="0 0 300 220" aria-hidden="true">
                    {FACES[i]}
                  </svg>
                  <button
                    type="button"
                    className="layer__spot"
                    aria-label={`Go to step ${i + 1}, ${f.step}`}
                    aria-current={i === active ? "step" : undefined}
                    disabled={i > built}
                    onClick={() => steps.current.children[i].scrollIntoView({ block: "center" })}
                  >
                    {i + 1}
                  </button>
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="build__turn" onClick={() => setView((v) => ({ ...v, z: v.z - 90 }))}>
            Turn it
          </button>
        </div>

        <ol className="build__steps" ref={steps}>
          {flow.map((f, i) => (
            <li key={f.step} className={i === active ? "is-active" : ""}>
              <h3>{f.step}</h3>
              <p className="tag">{f.tool}</p>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
