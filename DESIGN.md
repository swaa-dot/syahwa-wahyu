# Design direction

Reading this as: a personal portfolio for recruiters and clients, in an anime / manga style.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

## Decisions and their reasons

| Decision | Reason |
| --- | --- |
| Hero is a cel-shaded colour page, sections are ink on paper | Manga chapters open on a colour page, then turn black and white |
| Core colours: ink, sky blue, sun yellow. Accent: red | The sky and the character's jacket set them; red marks the active or destructive control |
| Cyan and green appear only in the skill playground and cover art | They separate the skill groups; the art is illustration, not interface |
| Dots (screentone) and focus lines | They are the shading and emphasis marks of printed manga |
| Archivo, wide and heavy, skewed | One variable font covers the title lettering and the body text |
| Caveat Brush for section notes | Reads as the author's handwriting in the margin |
| Square corners and 3px ink borders | Panels are drawn boxes; only the skill balls and the dial are round |
| The first project is larger | The order in `data/site.js` is the ranking, and the first one leads |
| Star on the story line | Same star as the patch on the character's jacket |
| Arrow on contact links | Those links open another site in a new tab |

## Motion

- Section heads, projects, the playground and timeline entries reveal once. Body text does not move.
- Only the sky and the character's hair loop, and the Pause button in the hero stops both.
- The impact burst confirms a click on a control. It does not fire on empty space.
- `prefers-reduced-motion` turns all of it off.
