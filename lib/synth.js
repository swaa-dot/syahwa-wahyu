// Mesin musik generatif berbasis Web Audio API.
// Semua bunyi disintesis dari osilator dan noise di browser, jadi tidak ada
// rekaman atau sampel pihak ketiga: bebas hak cipta dan tanpa file audio.
// Lagu disusun dari aturan (progresi akor, pola ritme) plus sedikit acak,
// sehingga tiap pemutaran sedikit berbeda.

const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function makeImpulse(ctx, seconds, decay) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function makeNoise(ctx) {
  const len = ctx.sampleRate;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

// ---------- Instrumen ----------

function tone(ctx, out, { freq, t, dur, type = "sine", gain = 0.2, attack = 0.01, release = 0.3, cutoff = 8000, q = 0.7, detune = 0 }) {
  const osc = ctx.createOscillator();
  const filt = ctx.createBiquadFilter();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  osc.detune.value = detune;
  filt.type = "lowpass";
  filt.frequency.value = cutoff;
  filt.Q.value = q;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + attack);
  g.gain.setValueAtTime(gain, t + Math.max(dur, attack));
  g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, attack) + release);
  osc.connect(filt).connect(g).connect(out);
  osc.start(t);
  osc.stop(t + dur + release + 0.05);
}

function pad(ctx, out, notes, t, dur, gain = 0.05) {
  for (const n of notes) {
    for (const det of [-9, 0, 8]) {
      tone(ctx, out, { freq: mtof(n), t, dur, type: "sawtooth", gain, attack: dur * 0.35, release: dur * 0.6, cutoff: 900, detune: det });
    }
  }
}

function bell(ctx, out, midi, t, gain = 0.07) {
  tone(ctx, out, { freq: mtof(midi), t, dur: 0.02, gain, attack: 0.005, release: 2.2 });
  tone(ctx, out, { freq: mtof(midi) * 2.76, t, dur: 0.01, gain: gain * 0.3, attack: 0.003, release: 0.8 });
}

function pluck(ctx, out, midi, t, gain = 0.09, bright = 2600) {
  const osc = ctx.createOscillator();
  const filt = ctx.createBiquadFilter();
  const g = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.value = mtof(midi);
  filt.type = "lowpass";
  filt.Q.value = 4;
  filt.frequency.setValueAtTime(bright, t);
  filt.frequency.exponentialRampToValueAtTime(180, t + 0.5);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
  osc.connect(filt).connect(g).connect(out);
  osc.start(t);
  osc.stop(t + 1);
}

function kick(ctx, out, t, gain = 0.5) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.frequency.setValueAtTime(130, t);
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
  osc.connect(g).connect(out);
  osc.start(t);
  osc.stop(t + 0.45);
}

function noiseHit(ctx, out, noise, t, { gain = 0.08, type = "highpass", freq = 7000, decay = 0.05 }) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  src.connect(f).connect(g).connect(out);
  src.start(t, Math.random() * 0.5);
  src.stop(t + decay + 0.02);
}

// ---------- Lagu ----------

export const SYNTH_TRACKS = {
  // Ambient: pad lambat, bass panjang, lonceng pentatonik acak
  orbit: {
    bpm: 68,
    stepsPerBeat: 2,
    play(ctx, o, step, t, sd) {
      const prog = [
        [57, 60, 64, 67, 71],
        [53, 57, 60, 64],
        [48, 55, 62, 64],
        [55, 59, 62, 66],
      ];
      const bar = Math.floor(step / 16) % prog.length;
      const chord = prog[bar];
      if (step % 16 === 0) {
        pad(ctx, o.bus, chord, t, sd * 16);
        tone(ctx, o.bus, { freq: mtof(chord[0] - 12), t, dur: sd * 14, gain: 0.12, attack: 1.2, release: 2 });
      }
      if (Math.random() < 0.28) bell(ctx, o.wetOnly, pick([69, 72, 74, 76, 79, 81, 84]), t);
    },
  },
  // Lo-fi: drum lembut, piano elektrik, arpeggio
  resonansi: {
    bpm: 82,
    stepsPerBeat: 4,
    play(ctx, o, step, t, sd) {
      const prog = [
        [50, 53, 57, 60],
        [55, 59, 62, 65],
        [48, 52, 55, 59],
        [45, 48, 52, 55],
      ];
      const s = step % 16;
      const chord = prog[Math.floor(step / 16) % prog.length];
      const swing = s % 2 === 1 ? sd * 0.18 : 0;
      const tt = t + swing;
      if (s === 0 || s === 10) kick(ctx, o.dry, tt, 0.45);
      if (s === 4 || s === 12) noiseHit(ctx, o.bus, o.noise, tt, { gain: 0.12, type: "bandpass", freq: 1800, decay: 0.18 });
      if (s % 2 === 0 || Math.random() < 0.3) noiseHit(ctx, o.dry, o.noise, tt, { gain: s % 4 === 2 ? 0.05 : 0.03 });
      if (s === 0) {
        for (const n of chord) {
          tone(ctx, o.bus, { freq: mtof(n + 12), t: tt, dur: sd * 12, type: "triangle", gain: 0.035, attack: 0.02, release: 0.8, cutoff: 1800 });
          tone(ctx, o.bus, { freq: mtof(n + 12), t: tt, dur: sd * 12, gain: 0.03, attack: 0.01, release: 0.8 });
        }
        tone(ctx, o.dry, { freq: mtof(chord[0] - 12), t: tt, dur: sd * 7, type: "triangle", gain: 0.2, release: 0.2, cutoff: 400 });
      }
      if (s === 8) tone(ctx, o.dry, { freq: mtof(chord[0] - 12), t: tt, dur: sd * 6, type: "triangle", gain: 0.16, release: 0.2, cutoff: 400 });
      if (s % 2 === 0) {
        const n = chord[(s / 2) % chord.length] + 24;
        if (Math.random() < 0.75) tone(ctx, o.bus, { freq: mtof(n), t: tt, dur: sd * 0.6, type: "triangle", gain: 0.045, release: 0.35, cutoff: 3000 });
      }
    },
  },
  // Drone: dengung D, petikan acak modus dorian
  entropi: {
    bpm: 96,
    stepsPerBeat: 2,
    play(ctx, o, step, t, sd) {
      if (step % 32 === 0) {
        for (const [n, det] of [[38, 0], [45, 4], [50, -5]]) {
          tone(ctx, o.bus, { freq: mtof(n), t, dur: sd * 30, type: "sawtooth", gain: 0.04, attack: 2.5, release: 3, cutoff: 500, detune: det });
        }
      }
      if (step % 4 === 0) tone(ctx, o.dry, { freq: mtof(26), t, dur: sd * 0.6, gain: 0.25, release: 0.4 });
      const scale = [62, 64, 65, 67, 69, 71, 72, 74, 76];
      const p = step % 8 === 0 ? 0.9 : 0.38;
      if (Math.random() < p) pluck(ctx, o.bus, pick(scale) - (Math.random() < 0.3 ? 12 : 0), t, 0.08, 1200 + Math.random() * 3000);
    },
  },
};

// ---------- Mesin ----------

export function createEngine() {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();

  const master = ctx.createGain();
  master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.ratio.value = 3;
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;
  master.connect(comp).connect(analyser).connect(ctx.destination);

  const reverb = ctx.createConvolver();
  reverb.buffer = makeImpulse(ctx, 3.8, 2.6);
  const wet = ctx.createGain();
  wet.gain.value = 0.45;
  reverb.connect(wet).connect(master);

  const dry = ctx.createGain();
  dry.connect(master);
  const bus = ctx.createGain(); // kering + reverb
  bus.connect(master);
  bus.connect(reverb);
  const wetOnly = ctx.createGain();
  wetOnly.gain.value = 0.7;
  wetOnly.connect(reverb);
  wetOnly.connect(master);

  const outs = { dry, bus, wetOnly, noise: makeNoise(ctx) };

  let track = null;
  let step = 0;
  let nextTime = 0;
  let timer = 0;
  let volume = 0.7;
  let media = null;
  let mediaSrc = null;
  let pendingStop = 0;
  let playing = false;

  function schedule() {
    if (!track) return;
    const sd = 60 / track.bpm / track.stepsPerBeat;
    while (nextTime < ctx.currentTime + 0.15) {
      track.play(ctx, outs, step, nextTime, sd);
      step++;
      nextTime += sd;
    }
  }

  function stopSynth() {
    clearInterval(timer);
    timer = 0;
    track = null;
  }

  function stopMedia() {
    if (media) {
      media.pause();
      media.onended = null;
    }
  }

  return {
    ctx,
    analyser,
    async load(item, onEnded) {
      clearTimeout(pendingStop);
      stopSynth();
      stopMedia();
      if (item.src) {
        if (!media) {
          media = new Audio();
          media.crossOrigin = "anonymous";
          mediaSrc = ctx.createMediaElementSource(media);
          mediaSrc.connect(dry);
        }
        media.src = item.src;
        media.onended = onEnded;
      } else {
        track = SYNTH_TRACKS[item.synth] || SYNTH_TRACKS.orbit;
      }
    },
    async play() {
      clearTimeout(pendingStop);
      playing = true;
      if (ctx.state !== "running") await ctx.resume();
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(volume, now + 0.8);
      if (track && !timer) {
        step = 0;
        nextTime = now + 0.05;
        schedule();
        timer = setInterval(schedule, 25);
      }
      if (media && media.src && !track) await media.play();
    },
    pause() {
      playing = false;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 0.4);
      pendingStop = setTimeout(() => {
        clearInterval(timer);
        timer = 0;
        stopMedia();
      }, 420);
    },
    setVolume(v) {
      volume = v;
      if (playing) master.gain.setTargetAtTime(v, ctx.currentTime, 0.05);
    },
    destroy() {
      clearTimeout(pendingStop);
      stopSynth();
      stopMedia();
      ctx.close();
    },
  };
}
