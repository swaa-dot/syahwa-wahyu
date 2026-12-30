# Syahwa Wahyu | Portfolio

An anime-styled portfolio built with Next.js (App Router, JavaScript). The hero is the "colour page", with a
cel-shaded sky and a character on a rooftop. The sections after it read like manga pages.
No UI, animation or 3D libraries.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Edit the content

All copy is in `data/site.js`. The site is public, so keep phone numbers, private email addresses, grades and
credentials out of that file. Each project has a `star` block: `situation`, `task`, `action` (a list) and `result`.
Cover art for each project is drawn in `components/ProjectArt.js`, keyed by `slug`.

## What lives where

| Part | File |
| --- | --- |
| Sky shader, time of day, parallax | `components/HeroSky.js` |
| City, power lines, rooftop, character | `components/HeroArt.js` |
| Reveal on scroll, click impact, hover bubble | `components/Effects.js` |
| 3D stack that builds up while scrolling | `components/BuildStory.js` |
| Skill playground (gravity, throw, blast) | `components/ParticleLab.js` |
| Contact form (copies the message, nothing is sent or stored) | `components/ContactForm.js` |
| Music player and synthesiser | `components/MusicPlayer.js`, `lib/synth.js` |

The visual direction and the reasons behind it are in `DESIGN.md`.

## Performance

- The sky is one small WebGL shader with a fixed pixel budget, drawn at up to 25 fps and paused off screen.
- The physics playground only runs while visible, and the audio engine is downloaded when you press play.
- Fonts are self-hosted by `next/font`.
- `prefers-reduced-motion` turns the animations off.

## Music

Tracks are generated in the browser. To add your own, put a file in `public/music/` and add an entry to `music` in
`data/site.js`. Only use CC0 / public domain tracks, or ones you have permission for.

## Deploy

`npm run build` writes `out/`, which Cloudflare Workers serves as static assets (see `wrangler.jsonc`).
