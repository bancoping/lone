# LONE — The Last Archive

Original rose-gothic atmospheric puzzle visual novel for mobile and desktop browsers.

## Run

Enable GitHub Pages in repository Settings → Pages, choose Deploy from a branch → main → /(root), then visit the URL shown by GitHub. On GitHub Free the repository generally needs to be public for Pages; check visibility before changing it. The project does not need a server or API keys.

## Features

- 36 authored chapters, 217 dialogue lines, five residents and four endings.
- Ten interactive puzzle systems: sequences, evidence pairs, radio tuning, multiple choice, codes, sound tones, switches, matching, lantern circuits and pathfinding.
- Animated rose-gothic scenes, pixel and illustrated modes, optional non-graphic environmental stains, adaptive ambient sound, optional device speech synthesis, 3D procedural busts and illustrated relief portraits.
- Local autosaves, evidence archive, dialogue history, visited-location map, settings and ending replay.

## Reference artwork

The game runs with built-in procedural art. To activate the creator's supplied reference art for all visitors, upload the supplied `art-pack.json` into the repository root beside `index.html`. Alternatively, import it locally in Settings. Choose Illustrated depth portrait in Settings to see the supplied expression variants; 3D busts are procedurally modeled approximations rather than texture-matched anime rigs.

## Verification

Automated JavaScript execution against a simulated DOM completed all 36 chapters, every puzzle type, all four endings, wrong-answer rejection, save reloads and settings persistence. All JavaScript files parse. Fifteen character/mood meshes were checked for finite projected geometry. These checks do not replace real-device rendering, audio, accessibility or playtime testing.

No verified multi-hour playtime claim is made. The original 12-chapter prototype is retained in `prototype.html`.
