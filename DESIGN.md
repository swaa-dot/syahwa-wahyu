# Design direction

Reading this as: a personal portfolio for recruiters and clients, in an anime / manga style.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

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

- Scrolling always moves the page at its normal speed. Nothing opens or changes page by itself.
- The 3D stack explains the build order (schema, endpoint, screen): each step puts its layer on. It stays beside the
  text, turns by dragging or with a button, and its numbers jump to their step.
- The city and the character answer the mouse, so the hero reads as layers with depth. The name's letters lift on hover.
- Project covers lean towards the mouse to show that the panel can be opened.
- Tab content arrives in reading order, which confirms that the tab changed.
- Section heads, projects, the playground and timeline entries reveal once. Body text does not move.
- Only the sky and the character's hair loop, and the Pause button in the hero stops both.
- The impact burst confirms a click on a control. It does not fire on empty space.
- `prefers-reduced-motion` turns all of it off.
