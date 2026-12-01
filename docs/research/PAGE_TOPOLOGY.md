# Page Topology — jjettas.com (home)

Source: https://jjettas.com/ — captured 1440×900 and 390×844.
Interaction model legend: **scroll** = driven by window scroll position inside a
sticky/pinned pane, **drag** = pointer drag, **hover** = pointer only,
**time** = autonomous animation.

| # | Section | Component | Interaction model | Layout |
|---|---------|-----------|-------------------|--------|
| 0 | Loader | `Preloader` | time | Fixed full-bleed ink panel, brand mark bottom-left, `%` counter bottom-right (display font). Slides up after 100% and unmounts. |
| 1 | Hero + Signature Moments | `HeroStage` | **scroll** (620vh pinned stage) | Sticky 100svh pane. Light editorial hero is clipped by a rising diagonal (clip-path polygon) revealing a dark stage: giant `SIGNATURE MOMENTS` display word, yard-line field, 5 collectible cards that travel left, then a halftone **18**, then a halftone quote. |
| 2 | Quote | `QuoteSection` | **scroll** reveal + hover | Sticky 100svh inner panel inside a 112svh purple (`#241a33`) band. Centered quote mark, 3-line display headline, body copy. |
| 3 | Partnerships | `Partnerships` | **scroll** (660vh pinned) + dots (click) | Sticky pane. Purple pebble-textured `PARTNERSHIPS` word slides slowly, 6 partner scenes crossfade, vertical dot index (click = scroll to scene), partner copy left, `VIEW ALL` right, monochrome partner-logo marquee along the bottom. |
| 4 | Foundation | `Foundation` | **hover** (tiles expand) | Sand (`#d3c8ba`) band with a pebble screen texture. 2-line display heading, 5-tile photo strip (first tile flex-grow 4.2, others 1, grayscale until active), footer row with JJets Foundation copy + `LEARN MORE` pill. |
| 5 | Make A Play (gallery) | `MakeAPlay` | **drag** + time drift | Sand band. Centered 2-line display heading; draggable horizontal rail of 16 bone-framed polaroids with per-card rotation/offset and a hover caption gradient; drag has inertia and wraps infinitely. |
| 6 | Footer | `SiteFooter` | scroll reveal + hover | Leather/`#1b1424` band. Helmet cutout right, 2-line display headline + yellow `ON-FIELD` pill, glass nav panel (links, cleat, socials, legal), partner-logo mask marquee bottom. |
| — | Fixed chrome | `SiteChrome` + `MenuOverlay` | click + scroll tone sync | Fixed logo mark top-left, hamburger top-right, sound toggle bottom-right. `--logo-color` swaps between `#171220` and `#f6f3ef` based on the section at the viewport centre line. Hamburger opens a full-screen ink menu (clip-path reveal). |

## Page-level structure

- `main` → `HeroStage`, `QuoteSection`, `Partnerships`, `Foundation`, `MakeAPlay`, `SiteFooter`.
- One smooth-scroll instance (Lenis, duration 1.15s) wraps the window scroll.
- Fixed layers: nav (z 60), sound toggle (z 62), menu (z 200), loader (z 300).
- Typography: display = `beachwood` variable (wdth 50, wght 700, line-height 0.83,
  uppercase); body = `fontBody` 400 / 800; labels = `fontMono` with 0.12em tracking.
- Textures: `textures/pebble.webp` (480px tile), `textures/paper-grain.webp`,
  `footer/texture.webp` (560px tile), `textures/light-01.webp`, `footer/light-04.webp`.
