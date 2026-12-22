"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Scene 3D hero: awan partikel berbentuk bola yang beriak seperti fungsi gelombang,
// tiga orbit elektron, dan grid holografik. Kamera mengikuti mouse, dan di ponsel
// mengikuti giroskop sehingga layar terasa seperti jendela ke ruang 3D (AR).
// Saat digulir, partikel memencar dan scene berputar.

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScatter;
  uniform float uPixel;
  attribute float aRand;
  varying float vRand;
  varying float vDepth;
  void main() {
    vec3 p = position;
    vec3 n = normalize(p);
    float wave = sin(p.y * 3.2 + uTime * 1.1) * 0.09
               + sin(p.x * 4.1 - uTime * 0.8) * 0.07
               + sin(p.z * 5.3 + uTime * 1.4) * 0.04;
    p += n * wave;
    p += n * uScatter * (0.6 + aRand * 3.0);
    p.y += uScatter * (aRand - 0.5) * 2.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.2 + aRand * 3.2) * uPixel * (6.0 / -mv.z);
    vRand = aRand;
    vDepth = clamp((-mv.z - 6.0) / 4.0, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform float uFade;
  varying float vRand;
  varying float vDepth;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uInk, uAccent, step(0.82, vRand));
    gl_FragColor = vec4(col, a * (1.0 - vDepth * 0.7) * uFade * 0.9);
  }
`;

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(120,150,255,0.8)");
  grd.addColorStop(1, "rgba(60,100,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export default function HeroScene() {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = innerWidth < 760;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      el.classList.add("scene--fallback");
      return;
    }
    const dpr = Math.min(devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const world = new THREE.Group();
    scene.add(world);

    // Awan partikel
    const COUNT = mobile ? 3500 : 7000;
    const positions = new Float32Array(COUNT * 3);
    const rands = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      // Distribusi Fibonacci di permukaan bola, sedikit acak ke dalam
      const t = i / COUNT;
      const inc = Math.acos(1 - 2 * t);
      const az = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + (Math.random() - 0.5) * 0.18;
      positions[i * 3] = r * Math.sin(inc) * Math.cos(az);
      positions[i * 3 + 1] = r * Math.sin(inc) * Math.sin(az);
      positions[i * 3 + 2] = r * Math.cos(inc);
      rands[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));
    const uniforms = {
      uTime: { value: 0 },
      uScatter: { value: 0 },
      uPixel: { value: dpr },
      uFade: { value: 0 },
      uInk: { value: new THREE.Color("#ece8e1") },
      uAccent: { value: new THREE.Color("#4d7cff") },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const cloud = new THREE.Points(geo, mat);
    world.add(cloud);

    // Orbit elektron
    const glow = makeGlowTexture();
    const orbits = [];
    const orbitDefs = [
      { rx: 2.9, ry: 1.0, tilt: [0.4, 0, 0.3], speed: 0.9 },
      { rx: 2.6, ry: 0.85, tilt: [-0.9, 0.3, -0.6], speed: -1.25 },
      { rx: 3.2, ry: 1.15, tilt: [1.3, -0.2, 0.9], speed: 0.65 },
    ];
    for (const d of orbitDefs) {
      const group = new THREE.Group();
      group.rotation.set(...d.tilt);
      const curve = new THREE.EllipseCurve(0, 0, d.rx, d.ry);
      const pts = curve.getPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0));
      const line = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0xece8e1, transparent: true, opacity: 0 })
      );
      group.add(line);
      const electron = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glow, color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      electron.scale.setScalar(0.42);
      group.add(electron);
      world.add(group);
      orbits.push({ ...d, line, electron, phase: Math.random() * Math.PI * 2 });
    }

    // Grid holografik (lantai VR)
    const grid = new THREE.GridHelper(40, 40, 0x4d7cff, 0x2a2d33);
    grid.position.y = -2.6;
    grid.material.transparent = true;
    grid.material.opacity = 0;
    scene.add(grid);

    // Bintang latar
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 40;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      starPos[i * 3 + 2] = -Math.random() * 30 - 4;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0x8a8d93, size: 0.04, transparent: true, opacity: 0 })
    );
    scene.add(stars);

    // Input: mouse, giroskop, gulir
    const target = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };
    let scroll = 0;
    function onPointer(e) {
      target.x = (e.clientX / innerWidth) * 2 - 1;
      target.y = (e.clientY / innerHeight) * 2 - 1;
    }
    function onOrient(e) {
      if (e.gamma == null) return;
      target.x = Math.max(-1, Math.min(1, e.gamma / 30));
      target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    }
    function onScroll() {
      const h = el.parentElement?.offsetHeight || innerHeight;
      scroll = Math.min(Math.max(scrollY / h, 0), 1.2);
    }
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("deviceorientation", onOrient, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function resize() {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.8 ? 10.5 : 7.5;
      camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // Hanya render saat terlihat
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let intro = document.documentElement.classList.contains("is-ready") ? 0.001 : 0;
    const onReady = () => (intro = 0.001);
    addEventListener("lab:ready", onReady);

    let last = performance.now();
    let elapsed = 0;
    let raf = 0;
    function frame() {
      raf = requestAnimationFrame(frame);
      const now = performance.now();
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;
      elapsed += dt;
      if (!visible || document.hidden) return;
      const time = reduce ? 2 : elapsed;

      if (intro > 0 && intro < 1) intro = Math.min(intro + dt / 2.2, 1);
      const ease = 1 - Math.pow(1 - intro, 3);

      look.x += (target.x - look.x) * 0.05;
      look.y += (target.y - look.y) * 0.05;

      uniforms.uTime.value = time;
      uniforms.uScatter.value = scroll * 1.6 + (1 - ease) * 2.5;
      uniforms.uFade.value = ease * (1 - Math.min(scroll, 1) * 0.6);

      world.rotation.y = (reduce ? 0.4 : time * 0.08) + look.x * 0.5 + scroll * 1.4;
      world.rotation.x = look.y * 0.3 + scroll * 0.4;
      world.position.x = innerWidth > 960 ? 1.4 : 0;
      world.scale.setScalar(0.7 + ease * 0.3);

      for (const o of orbits) {
        const a = o.phase + time * o.speed;
        o.electron.position.set(Math.cos(a) * o.rx, Math.sin(a) * o.ry, 0);
        o.line.material.opacity = 0.18 * ease;
        o.electron.material.opacity = ease;
      }

      camera.position.x = look.x * 0.6;
      camera.position.y = -look.y * 0.4;
      camera.lookAt(0, 0, 0);

      grid.material.opacity = 0.35 * ease;
      grid.position.z = reduce ? 0 : (time * 0.6) % 1;
      stars.material.opacity = 0.7 * ease;

      renderer.render(scene, camera);
    }
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onPointer);
      removeEventListener("deviceorientation", onOrient);
      removeEventListener("scroll", onScroll);
      removeEventListener("lab:ready", onReady);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose?.();
      });
      glow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene" ref={mount} aria-hidden="true" />;
}
