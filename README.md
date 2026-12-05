# The Connected Steel & PEB Ecosystem: interactive pitch deck

A 16-slide, 16:9 (1920 × 1080) interactive pitch deck for an AI-powered B2B steel, PEB and construction ecosystem.
It runs entirely in the browser: one self-contained HTML file, no server, no network, no build step to *view* it.
"Steel MART" is a working name only.

## Run it

1. Open `steel-ecosystem-deck.html` in Chrome, Edge, Firefox or Safari (double-click is enough).
2. Press **F** for full screen. The 1920 × 1080 stage scales to any window and is letterboxed, not reflowed.

## Controls

| Action | Keys / input |
|---|---|
| Next step or slide | `→`  `↓`  `Space`  `PageDown`, mouse wheel, swipe left, "next" button |
| Previous | `←`  `↑`  `PageUp`, swipe right, "previous" button |
| First / last slide | `Home` / `End` |
| Contents drawer | `G` or `C` (or the list button). `Esc` closes it |
| Full screen | `F` (or the button) |
| Jump to a slide | Click a tick on the progress line, or pick from the contents drawer |
| Deep link | `steel-ecosystem-deck.html#7.2` opens slide 7 at step 2 |

Several slides reveal in steps (the step dots next to the counter show where you are).
Interactive slides: 1 (hover, focus or tap a structural component to name it; slide 16 reuses the same drawing), 4 (hover or select a pain point), 5 (hover or select a participant), 7 (edit the parsed fields, open a supplier), 8 (click a workflow step), 9 (select a role on the plan), 12 (select any matrix cell for its evidence and source).

## Print or export to PDF

Open the deck in Chrome, press `Ctrl/Cmd + P`, choose **Save as PDF**, set margins to *None* and enable *Background graphics*.
Each slide prints as one 1920 × 1080 page with every step already revealed. A ready-made `steel-ecosystem-deck.pdf` is included.

## Edit it

```
build.mjs            builds everything into steel-ecosystem-deck.html  (needs Node 18+, no dependencies)
src/theme.css        palette, derived contrast tokens, motion durations
src/base.css         stage, themes, reveal system, typography, HUD, print
src/deck.js          engine: navigation, steps, hash routing, fullscreen, contents drawer
src/data.js          ALL statistics, competitor evidence, sample ranges, roadmap, stakeholder lists
src/slides/NN-*.html slide markup, with NN-*.css and NN-*.js beside it
src/icons/*.svg      Lucide icons; any icon used in markup or in quotes in data.js is inlined automatically
```

Rebuild after any change: `node build.mjs`.

- **Change a number or claim:** edit `src/data.js` (slides 3, 5, 6, 12, 14 and 15 read from it).
- **Change copy on a slide:** edit that slide's `.html` (or `.js` where the slide builds its own content, e.g. 7, 8, 9, 13, 16).
- **Reorder slides:** rename the files (they are sorted by filename); the build renumbers everything.
- **Change colours:** `src/theme.css`. The deck uses the project palette plus a few derived, contrast-safe tints for small text.

Datum: a slide that sets `data-datum="y"` (optionally `data-datum-span="x0 x1"` and `data-datum-x="x"`) gets the deck's persistent hairline at that height; it glides from one slide's position to the next instead of being redrawn. `data-role="lead"` makes an element rise further on entry; `data-role="deco"` makes it fade in place.

Reveal system, in markup: `data-s="N"` shows an element at step N; `data-h="M"` hides it again at step M; `data-fx` picks the effect (`fade`, `scale`, `left`, `right`, `draw`); `style="--d:300"` delays it by 300 ms; `data-steps="N"` on the `<section>` sets how many steps the slide has.

## Evidence key (how to read the slides)

| Style | Meaning |
|---|---|
| Solid teal | Published or established |
| Hatched | Preliminary, from the original presentation. Not verified. Never animated |
| Dashed | Illustrative or proposed. Example data, hypotheses, concepts |

- **Slide 3** uses published figures from the Ministry of Steel (*An Overview of Steel Sector*, July 2026, Table 2; National Steel Policy 2017), reviewed 26 Nov 2026. The growth figure is calculated from that series. The preliminary supplier counts are no longer shown on this slide (they remain in `src/data.js`).
- **Slide 12** lists only what each platform publicly states on pages reviewed on 26 Nov 2026, with the source for each. "Not verified" means not confirmed on those pages, not that the capability is absent. The platform column and the four differentiators are hypotheses to test.
- **Slides 7, 8, 9** use placeholder suppliers, providers, scores and quote terms. They are labelled illustrative on the slide.
- **Slides 13 and 15** carry no prices and no dates.
- The platform is lead generation only. It does not guarantee availability, quality, delivery, project completion or financial credibility, and payments are undecided.

## Accessibility and motion

- Motion is restrained: fades, short slides, path drawing, staggered reveals. No bouncing, flashing or looping.
- `prefers-reduced-motion` is honoured: transitions and the travelling markers are switched off and everything appears at once.
- Controls are real buttons with labels and visible keyboard focus. Small text uses contrast-safe derived tints (see `src/theme.css`) chosen to meet WCAG AA; contrast was not audited with a tool.

## What was checked

Automated checks in headless Chromium (Playwright) at 1920 × 1080: full keyboard walk-through (38 presses to the end), Home/End/Space/PageDown, contents drawer, progress-tick jumps, deep links, no console or page errors, no text outside the slide or clipped, reduced-motion emulation, scaling at 1440 × 900, 1366 × 768 and 1024 × 768, interaction states on slides 4, 5, 7, 8, 9 and 12, and PDF print (16 pages). Every slide was also inspected visually at 1920 × 1080.

Not tested: Safari and Firefox, real touch devices, screen readers, and projector or external-display behaviour.

## Credits

Archivo (Omnibus-Type) and IBM Plex Mono (IBM), both SIL Open Font License, self-hosted from Google Fonts. Inter (SIL OFL, `src/assets/INTER-LICENSE.txt`) is kept only as a fallback. Icons from Lucide (ISC License).
