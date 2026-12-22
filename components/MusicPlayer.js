"use client";

import { useEffect, useRef, useState } from "react";

// Pemutar musik mengambang. Mesin audio baru dibuat saat tombol putar ditekan
// (browser melarang audio berbunyi sebelum ada interaksi pengguna).
// Kanvasnya adalah osiloskop: menggambar bentuk gelombang sinyal yang sedang diputar.
export default function MusicPlayer({ tracks }) {
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [error, setError] = useState("");
  const engine = useRef(null);
  const canvas = useRef(null);
  const root = useRef(null);
  const loadedIndex = useRef(-1);
  const indexRef = useRef(0);
  const switchTimer = useRef(0);

  const track = tracks[index];

  async function ensureEngine() {
    if (!engine.current) {
      const { createEngine } = await import("@/lib/synth");
      engine.current = createEngine();
      engine.current.setVolume(volume);
    }
    return engine.current;
  }

  async function start(i) {
    try {
      setError("");
      const e = await ensureEngine();
      if (loadedIndex.current !== i) {
        await e.load(tracks[i], () => go(1));
        loadedIndex.current = i;
      }
      await e.play();
      setPlaying(true);
    } catch {
      setError("Audio tidak bisa diputar di browser ini.");
      setPlaying(false);
    }
  }

  function toggle() {
    if (playing) {
      clearTimeout(switchTimer.current);
      engine.current?.pause();
      setPlaying(false);
    } else {
      start(index);
    }
  }

  // Memilih lagu langsung memutarnya, dengan jeda singkat agar lagu lama memudar dulu.
  function select(i) {
    indexRef.current = i;
    setIndex(i);
    const wasRunning = !!engine.current;
    engine.current?.pause();
    loadedIndex.current = -1;
    clearTimeout(switchTimer.current);
    switchTimer.current = setTimeout(() => start(i), wasRunning ? 450 : 0);
  }

  function go(dir) {
    select((indexRef.current + dir + tracks.length) % tracks.length);
  }

  useEffect(() => {
    engine.current?.setVolume(volume);
  }, [volume]);

  useEffect(
    () => () => {
      clearTimeout(switchTimer.current);
      engine.current?.destroy();
    },
    []
  );

  // Osiloskop
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const g = c.getContext("2d");
    const dpr = Math.min(devicePixelRatio, 2);
    const W = c.clientWidth;
    const H = c.clientHeight;
    c.width = W * dpr;
    c.height = H * dpr;
    g.scale(dpr, dpr);
    let raf = 0;
    let data = null;
    const t0 = performance.now();

    function draw(now) {
      g.clearRect(0, 0, W, H);
      g.lineWidth = 1.4;
      g.strokeStyle = playing ? "#9fb7ff" : "rgba(236,232,225,0.35)";
      g.shadowColor = "rgba(77,124,255,0.8)";
      g.shadowBlur = playing ? 6 : 0;
      g.beginPath();
      const an = engine.current?.analyser;
      if (playing && an) {
        if (!data || data.length !== an.fftSize) data = new Uint8Array(an.fftSize);
        an.getByteTimeDomainData(data);
        // Cari titik naik melewati nol agar gelombang tampak diam (trigger osiloskop)
        let start = 0;
        for (let i = 1; i < data.length / 2; i++) {
          if (data[i - 1] < 128 && data[i] >= 128) {
            start = i;
            break;
          }
        }
        const span = 512;
        for (let i = 0; i < span; i++) {
          const v = (data[start + i] - 128) / 128;
          const x = (i / (span - 1)) * W;
          const y = H / 2 - v * H * 1.6;
          i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
      } else {
        const ph = (now - t0) / 900;
        for (let x = 0; x <= W; x += 2) {
          const y = H / 2 + Math.sin(x / 7 + ph) * 1.2;
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
      }
      g.stroke();
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Tutup panel saat klik di luar atau Esc
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !root.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const y0 = scrollY;
    const onScroll = () => Math.abs(scrollY - y0) > 120 && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div className={`player ${open ? "player--open" : ""} ${playing ? "player--on" : ""}`} ref={root}>
      <div className="player__panel" id="player-panel" inert={!open} aria-hidden={!open}>
        <p className="player__head mono">
          <span>Pita sinyal</span>
          <span>{tracks.length} lagu</span>
        </p>
        <ol className="player__list">
          {tracks.map((t, i) => (
            <li key={t.title}>
              <button
                type="button"
                className={`ptrack ${i === index ? "ptrack--on" : ""}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => select(i)}
              >
                <span className="ptrack__no mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="ptrack__meta">
                  <span className="ptrack__title">{t.title}</span>
                  <span className="ptrack__sub mono">{t.note || t.artist}</span>
                </span>
                <span className="ptrack__eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </button>
            </li>
          ))}
        </ol>

        <label className="player__vol">
          <span className="mono">Volume</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            style={{ "--v": `${volume * 100}%` }}
          />
        </label>

        <p className="player__license mono">
          {track.artist} · {track.license}
        </p>
      </div>

      <div className="player__bar">
        <button
          type="button"
          className="player__play"
          onClick={toggle}
          aria-label={playing ? `Jeda ${track.title}` : `Putar ${track.title}`}
          data-magnetic="0.25"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {playing ? (
              <path d="M8 6h3v12H8zM13 6h3v12h-3z" />
            ) : (
              <path d="M8 5.5v13l10.5-6.5z" />
            )}
          </svg>
        </button>

        <canvas className="player__scope" ref={canvas} aria-hidden="true" />

        <div className="player__now" aria-live="polite">
          <span className="player__title">{track.title}</span>
          <span className="player__sub mono">{error || (playing ? "sedang diputar" : "musik · klik putar")}</span>
        </div>

        <button type="button" className="player__skip" onClick={() => go(1)} aria-label="Lagu berikutnya">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l8 6-8 6zM16 6h2v12h-2z" />
          </svg>
        </button>

        <button
          type="button"
          className="player__more"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="player-panel"
          aria-label="Daftar lagu dan volume"
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </div>
  );
}
