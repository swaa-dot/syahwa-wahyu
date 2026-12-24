"use client";

import { useEffect, useRef, useState } from "react";

// Floating music player. The audio engine is only downloaded and created when play is pressed.
// The little canvas is an oscilloscope of whatever is playing.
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
      setError("Audio can't play in this browser.");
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

  // Picking a track plays it, after a short pause so the old one can fade out.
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

  // Oscilloscope: animates only while playing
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

    function draw() {
      g.clearRect(0, 0, W, H);
      g.lineWidth = 2;
      g.strokeStyle = playing ? "#1677ff" : "rgba(18,20,43,0.35)";
      g.beginPath();
      const an = engine.current?.analyser;
      if (playing && an) {
        if (!data || data.length !== an.fftSize) data = new Uint8Array(an.fftSize);
        an.getByteTimeDomainData(data);
        // Start at a rising zero crossing so the wave looks steady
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
        g.moveTo(0, H / 2);
        g.lineTo(W, H / 2);
      }
      g.stroke();
      if (playing) raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // Close the panel on outside click, Esc or scrolling away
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
        <p className="player__head">
          <span>Soundtrack</span>
          <span>{tracks.length} tracks</span>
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
                <span className="ptrack__meta">
                  <span className="ptrack__title">{t.title}</span>
                  <span className="ptrack__sub">{t.note || t.artist}</span>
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

        <p className="player__license">
          {track.artist}. {track.license}.
        </p>
      </div>

      <div className="player__bar">
        <button
          type="button"
          className="player__play"
          onClick={toggle}
          aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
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
          <span className="player__sub">{error || (playing ? "Now playing" : "Press play")}</span>
        </div>

        <button type="button" className="player__skip" onClick={() => go(1)} aria-label="Next track">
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
          aria-label="Track list and volume"
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </div>
  );
}
