"use client";

import { useEffect, useRef, useState } from "react";

// Anime sky painted by one small WebGL fragment shader (no 3D library).
// Clouds are stacks of round "puffs" cut into three flat tones, like cel painting.
// It is drawn at a reduced resolution and at 24 fps, and stops when off screen.

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uLook;
uniform vec3 uTop, uMid, uLow, uLit, uBody, uShade, uSunCol;
uniform vec2 uSun;
uniform float uNight;

float hash(float n){ return fract(sin(n) * 43758.5453); }
vec2 hash2(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
float n1(float x){
  float i = floor(x), f = fract(x);
  return mix(hash(i), hash(i + 1.), f * f * (3. - 2. * f));
}
float puff(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float d = 1.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 r = g + hash2(i + g) - f;
    d = min(d, dot(r, r));
  }
  return 1. - sqrt(d);
}
float dens(vec2 p, float seed, float base, float amp, float s){
  float h = base + amp * (n1(p.x * 1.7 * s + seed) * .75 + n1(p.x * 4.3 * s + seed * 3.) * .25);
  float b = puff(p * 4. * s + seed) * .5 + puff(p * 9. * s + seed) * .32 + puff(p * 20. * s + seed) * .18;
  return (h - p.y) * 1.7 + (b - .62) * .6;
}
vec3 layer(vec3 col, vec2 p, float seed, float base, float amp, float s, float haze){
  float d = dens(p, seed, base, amp, s);
  if (d <= 0.) return col;
  vec2 l = normalize(uSun - p) * .05 / s;
  float v = d - dens(p + l, seed, base, amp, s) - 1.7 * l.y;
  v = v * 3.2 - d * .55 + .16;
  vec3 c = mix(uShade, uBody, step(-.12, v));
  c = mix(c, uLit, step(.06, v));
  c = mix(c, uLow, clamp(haze + smoothstep(.42, .08, p.y) * .75, 0., 1.));
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2((uv.x - .5) * max(asp, .8), uv.y);
  vec3 col = mix(uLow, uMid, smoothstep(.12, .55, uv.y));
  col = mix(col, uTop, smoothstep(.45, 1., uv.y));

  float sd = distance(p, uSun);
  col = mix(col, uSunCol, exp(-sd * 5.) * .55);
  col = mix(col, uSunCol, step(sd, .055));

  if (uNight > .01) {
    vec2 g = p * 34.;
    vec2 h = hash2(floor(g));
    float star = step(length(fract(g) - .2 - h * .6), .05 + h.x * .05) * step(.72, h.y);
    star *= .6 + .4 * sin(uTime * 2. + h.x * 40.);
    col = mix(col, vec3(1.), star * uNight * smoothstep(.3, .6, uv.y));
  }

  float wisp = puff(vec2(p.x * 1.6 - uTime * .006 + p.y * 1.5, p.y * 11.)) * .6 + puff(vec2(p.x * 4. - uTime * .01, p.y * 26.)) * .4;
  col = mix(col, uLit, step(.74, wisp) * .4 * smoothstep(.6, .85, uv.y));

  vec2 look = uLook * .02;
  col = layer(col, p + vec2(uTime * .004, 0.) + look, 11., .2, .42, 1.25, .28);
  col = layer(col, p + vec2(uTime * .009, 0.) + look * 2., 3.7, .02, .62, 1., 0.);
  gl_FragColor = vec4(col, 1.);
}`;

const MOODS = {
  day: {
    uTop: "#0b5bea", uMid: "#2f97ff", uLow: "#bdeaff", uLit: "#ffffff", uBody: "#d9ecff", uShade: "#93bdf2",
    uSunCol: "#fffbe0", sun: [0.34, 0.9], night: 0,
  },
  dusk: {
    uTop: "#3a2a8c", uMid: "#e8558a", uLow: "#ffc46b", uLit: "#ffe7b8", uBody: "#ff9d86", uShade: "#a34d9c",
    uSunCol: "#fff3c4", sun: [0.3, 0.42], night: 0.25,
  },
  night: {
    uTop: "#070b34", uMid: "#17308a", uLow: "#4f8be0", uLit: "#9cc2ff", uBody: "#456bc4", uShade: "#22388a",
    uSunCol: "#fdf6d0", sun: [0.33, 0.84], night: 1,
  },
};
const COLORS = ["uTop", "uMid", "uLow", "uLit", "uBody", "uShade", "uSunCol"];
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const flat = (m) => [...COLORS.flatMap((k) => rgb(m[k])), ...m.sun, m.night];

export default function HeroSky() {
  const canvas = useRef(null);
  const target = useRef("day");
  const redraw = useRef(null);
  const [mood, setMood] = useState("day");
  const [paused, setPaused] = useState(false);
  const still = useRef(false);

  function change(next) {
    setMood(next);
    target.current = next;
    canvas.current.closest(".hero").dataset.mood = next;
    redraw.current?.();
  }

  // Stops the clouds here and the character's hair in CSS.
  function togglePause() {
    still.current = !paused;
    setPaused(still.current);
    canvas.current.closest(".hero").classList.toggle("is-paused", still.current);
  }

  useEffect(() => {
    const el = canvas.current;
    const hero = el.closest(".hero");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = el.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false });

    // Parallax for the drawn layers; also the only effect that needs scroll.
    let sraf = 0;
    const onScroll = () => {
      sraf ||= requestAnimationFrame(() => {
        sraf = 0;
        if (scrollY < innerHeight * 1.2) hero.style.setProperty("--s", (scrollY / innerHeight).toFixed(3));
      });
    };
    if (!reduce) addEventListener("scroll", onScroll, { passive: true });
    const stopScroll = () => {
      cancelAnimationFrame(sraf);
      removeEventListener("scroll", onScroll);
    };

    // Tells CSS when the hero is gone (pauses the hair, shows the player on phones).
    let onVisible = () => {};
    const io = new IntersectionObserver(([e]) => {
      hero.classList.toggle("is-offscreen", !e.isIntersecting);
      onVisible(e.isIntersecting);
    });
    io.observe(hero);
    const stopBasics = () => {
      stopScroll();
      io.disconnect();
    };
    if (!gl) return stopBasics; // the CSS gradient behind the canvas stays visible

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      el.style.display = "none";
      return stopBasics;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = {};
    for (const k of [...COLORS, "uRes", "uTime", "uLook", "uSun", "uNight"]) u[k] = gl.getUniformLocation(prog, k);

    const now = flat(MOODS[target.current]);
    const look = { x: 0, y: 0, tx: 0, ty: 0 };
    let time = 0;

    function draw(snap) {
      flat(MOODS[target.current]).forEach((v, i) => (now[i] += (v - now[i]) * (snap ? 1 : 0.09)));
      COLORS.forEach((k, i) => gl.uniform3f(u[k], now[i * 3], now[i * 3 + 1], now[i * 3 + 2]));
      const n = COLORS.length * 3;
      // Keep the sun inside narrow screens.
      const half = Math.max(el.width / el.height, 0.8) / 2;
      const visible = el.width / el.height / 2 / half;
      gl.uniform2f(u.uSun, now[n] * 2 * half * visible, now[n + 1]);
      gl.uniform1f(u.uNight, now[n + 2]);
      look.x += (look.tx - look.x) * 0.08;
      look.y += (look.ty - look.y) * 0.08;
      gl.uniform2f(u.uLook, look.x, look.y);
      gl.uniform2f(u.uRes, el.width, el.height);
      gl.uniform1f(u.uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // Pixel budget instead of device pixel ratio, so a phone never paints 3x.
    function resize() {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const budget = w < 820 ? 260000 : 800000;
      const scale = Math.min(Math.sqrt(budget / (w * h)), devicePixelRatio);
      el.width = Math.round(w * scale);
      el.height = Math.round(h * scale);
      gl.viewport(0, 0, el.width, el.height);
      draw(reduce);
    }

    let raf = 0;
    let last = 0;
    function loop(t) {
      raf = requestAnimationFrame(loop);
      if (t - last < 40) return;
      if (!still.current) time += Math.min(t - last, 100) / 1000;
      last = t;
      if (!still.current) draw(false);
    }
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    onVisible = (visible) => {
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    };
    onVisible(!hero.classList.contains("is-offscreen"));
    redraw.current = () => (reduce || still.current) && draw(true);

    const onPointer = (e) => {
      look.tx = (e.clientX / innerWidth) * 2 - 1;
      look.ty = 1 - (e.clientY / innerHeight) * 2;
      // The city and the character follow in CSS.
      if (scrollY < innerHeight) hero.style.setProperty("--mx", look.tx.toFixed(3));
    };
    const mouse = matchMedia("(pointer: fine)").matches;
    if (mouse && !reduce) addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      stopBasics();
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("pointermove", onPointer);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <>
      <canvas className="hero__sky" ref={canvas} aria-hidden="true" />
      <div className="moods hero__fade" role="group" aria-label="Sky">
        {Object.keys(MOODS).map((m) => (
          <button key={m} type="button" aria-pressed={mood === m} onClick={() => change(m)}>
            {m[0].toUpperCase() + m.slice(1)}
          </button>
        ))}
        <button type="button" className="moods__pause" onClick={togglePause}>
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> sky animation</span>
        </button>
      </div>
    </>
  );
}
