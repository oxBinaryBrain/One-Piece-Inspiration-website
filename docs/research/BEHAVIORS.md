# Behaviors — jjettas.com (home)

All values below were read from the live site (`getComputedStyle`, DOM, and
scroll sweeps at 1440×900). They are the contract the clone implements in
`src/components/*` and `src/app/globals.css`.

## Global

| Thing | Value |
|---|---|
| Smooth scroll | Lenis, `duration 1.15`, ease-out expo, `html.lenis` class on the root |
| Body font-size | `calc(var(--vu) * 1.05)` → 15.12px at 1440 |
| `--vu` | `min(calc(min(100vw,1728px)/100), calc(1.8 * max(1vh, 700px/100)))` |
| Pebble tile | 480px, leather tile 560px |
| Background bars | `#0b0a0f` base, pebble `mix-blend-mode: screen` |
| Nav tone | logo/hamburger colour flips `#171220` (light sections) ↔ `#f6f3ef` (dark) with a 0.4s ease |
| Hamburger hover | top bar `translateX(2px)`, bottom bar `translateX(-2px)`, 0.18s `cubic-bezier(.2,0,0,1)` |
| Sound toggle | 46px circle, 5 bars (35% / 60% / 85% / 45% / 70%), when pressed bars animate `jj-sound-eq` 0.85s alternate, staggered 0.12s |
| Menu | full-screen `#1a0e30` + pebble; opens with `clip-path: inset(0 0 100% 0)` → `inset(0)` over 0.8s `cubic-bezier(.65,.05,.36,1)` |

## Hero stage (section height 620vh, sticky pane 100svh)

`p = -rect.top / (rect.height - viewportHeight)`

| Phase | Trigger | Before → After | Transition |
|---|---|---|---|
| Diagonal wipe | `wipe = (p/0.3)^0.75` | hero clip `polygon(0 0,100% 0,100% 100%,0 120%)` → bottom edge sweeps to `-2% / -22%` | per-frame, `clip-path` on `.hero-window`, inner content scales `1 → 0.84` and translates `0 → 12%` |
| Hero geometry (verified against source) | static | portrait 1225×882 at (108, 72); rookie card 144×211 at (48, 431); side copy 196px wide at y 666; signature 205×173 at (1192, 469) | absolute, `--vu` based |
| Hero copy fade | `p 0.2 → 0.3` | opacity 1 → 0 | per-frame |
| Mini rookie card | same wipe | `translate(0,0) rot(-1.5deg)` → `translate(210%,-120%) rot(-33.5deg) scale(.8)` | per-frame |
| Signature word | `p 0.06 → 0.2` in, `0.7 → 0.86` out | `translateX(6vw) → -38vw` | per-frame, opacity ramp |
| Field + yard numbers | `p 0.06 → 0.2` | opacity 0 → 0.9 | per-frame |
| Cards | group `x` eases from `-7vw` to `-85vw` (`t=(p-0.2)/0.6`); card `i` sits at `x + i*30.5vw`, y slot `[17.5%, 39%, 10%, 24%, 6%]` of viewport, rotate `[2.2,-2.4,1.4,-1.8,2.6]deg` ±4deg over the phase | fade out `p 0.62 → 0.8` | per-frame `translate3d` |
| Halftone 18 | `p 0.72 → 0.80` reveal, out `0.82 → 0.87` | `clip-path: inset(0 100% 0 0)` → `inset(0)` | per-frame |
| Halftone quote | `p 0.845 → 0.93` | 3 lines, `translateY 6% → 0`, staggered 0.02 | per-frame |

Halftone technique: text rendered in the display font with
`background-image: radial-gradient(circle at center, rgba(244,239,230,.92) 34%, transparent 37%)`,
`background-size: 14px 14px`, `background-clip: text`.
The `18` is 108svh, wdth 92; the in-stage quote is 21vw (wdth 50) with a 6px dot grid.

## Quote section

- `#241a33` band, 112svh, sticky inner 100svh. Padding `12vu 3vu 4vu` biases the block below centre.
- Boot reveal: each line `translateY(105%) → 0`, 1s `cubic-bezier(.16,1,.3,1)`, 90ms stagger, triggered once at ~20% visibility.
- Headline `clamp(48px, 16.5vw, 240px)` / 0.94 in `#a89e90`, **scaled 0.55 → 1.0** with section progress (the source zooms the quote as you scroll: ~650px wide at entry, ~1300px at the middle).
- Photo stack: three 370×506 bone polaroids (10px frame, `0 34px 80px -26px` shadow) centred on the headline, offset ±8px/±3deg, the active one on top and cycling every third of the section; inactive cards dimmed to `brightness(.86)`.
- Quote mark 7.2vu, centred, above the headline, behind the photo stack.
- Body 15px `rgba(244,239,230,.82)`.

## Partnerships (660vh pinned)

- `p` = section progress; scene index `floor(p * 6)` (clamped 0–5).
- Scenes crossfade 0.55s `cubic-bezier(.65,.05,.36,1)`; the pinned pane stays put.
- Word `PARTNERSHIPS` is an **auto marquee** (70s linear, three copies, -33.333% loop), 23.5vu, purple `#5c40a8` with the pebble texture through the glyphs (`background-clip: text` + `background-blend-mode: multiply`), track offset -3vw.
- Partner beats: the first partner (Under Armour) shows its 3D cleat for the first 46% of its slot, then the two polaroids; the rest are single-beat.
- Dot index: 8px circles, active dot 34px, `height .5s` ease-editorial; click scrolls to that scene.
- Copy column 250px: name 20px/800, description 14px/1.5 at 72% bone.
- Logo marquee: 80s linear infinite, marks 3vu tall capped at 6.4vu wide, monochrome via `mask-image` over `#6c6076`, 5.4vw spacing.
- Single-image partners: full-bleed `object-fit: cover` (Pepsi, Oakley) or `contain` (GM, Beats).
- Paired partners (UA, Gatorade): two bone polaroids, `rotate(-4deg)`/`rotate(2.5deg)`, paper-grain multiply overlay, shadow `0 34px 80px -26px rgba(0,0,0,.8)`.

## Foundation

- Heading is one line: `clamp(38px, 10vw, 144px)`, `#2c1352`, line-height 0.9, `white-space: nowrap`.
- Tile hover/focus: `flex-grow` 1 → 4.2 over 700ms `cubic-bezier(.22,1,.36,1)`; active tile image `grayscale(0)`, inactive `grayscale(1) sepia(.4) brightness(.95)` (same 700ms). Strip height `min(52.5svh, 500px)`, gap 8px.
- Pills: `hover: scale(1.12)`, purple dome rises 200ms, label scales to 0.82 over 320ms `cubic-bezier(.34,1.56,.64,1)`.
- Mobile: strip becomes a 64vw snap rail (`scroll-snap-type: x mandatory`), tiles never grow.

## Make a Play

- Heading `clamp(34px, 10vw, 144px)`, two centred lines.
- Cards `300 + (i*23 % 110)`px wide capped at 64vw, `clamp(28px,3vw,60px)` gap.
- Rail auto-drifts 0.32px/frame, pauses on hover/off-screen; wrap at half track width (content duplicated once).
- Pointer drag adds `dx` to offset with 0.35 velocity carry-over and 0.94 decay.
- Card hover: `translateY(-10px) rotate(0) scale(1.04)` over 650ms `cubic-bezier(.22,1,.36,1)`; caption gradient fades in 450ms.

## Footer

- Full-height glass panel pinned to the left edge: 17.5vu (~252px) wide, `rgba(15,11,22,.9)` + 22px blur, rounded right edge, links 2.15vu (~31px)/1.68 starting 15vu from the top, cleat + socials at the bottom, legal below the border.
- Doodle (the signature SVG) 22.2vu wide × 10vu tall, offset 12vu right, above the headline.
- Headline 2 lines at `clamp(48px, 9.85vw, 142px)` / 0.83; boot reveal same as quote; `ON-FIELD` pill 27px below.
- Helmet cutout height 82%, flush right, `z-index: 2` (behind the copy) with a left-edge gradient to keep the headline legible.
- Partner marquee: same mask treatment at `z-index: 1`, `#b0a89d` mix at 55% opacity.
- Mobile: helmet stacks above the copy (`order: -1`), panel goes full width.

## Responsive

- 1440: hero rail 5 cards, foundation 5-tile flex strip, footer 2-column with cutout.
- ≤1023: hero side copy + mini card hidden; footer headline reflows.
- ≤767: hero stage 470vh with 42vw cards and mobile y-slots, partnerships 420vh with stacked meta, foundation/gallery single-column snap rails, gallery cards `min(Xpx, 64vw)`, footer stacks.

## Final QA round (1440×900, y-sweep 0→16200)

Measured & fixed this round (original vs clone side-by-side):

- Hero rail: the first card's image stays hidden for its whole life (the flying card represents it); only its label shows. Implemented via `visibility:hidden` on rail card index 0.
- Halftone 18: reveal `(p-0.632)/0.068`, erase wave `(p-0.7)/0.06` (linear wipe, fully gone by p≈0.76 / y≈4400), halftone opacity `smoothstep(0.6,0.64,p)`.
- Quote mega-dots: 3 dotted uppercase lines, `21.76vu`, opacity in `clamp((rect.top-1100)/350)`, out `clamp((1950-rect.top)/300)` × `1-clamp(-rect.top/300)`.
- Partnerships dotted word: dot grid `0.58vu`, fill `#3f2e7d` at 32% radius (dimmer than first pass; original reads ~#352767 against `#16101f`).
- Foundation: pinned rise with clip-path diagonal (left 1.395px/px, right 2.088px/px scroll rate, start y≈13524), wrapped in `margin-top:-100svh-642px` + 642px spacer.
- Footer reveal: `useInView` threshold 0.85 (original headline is mid-reveal at 94% visibility).
- Roll (menu flip): second face absolutely positioned at `top:100%`, hover `translateY(-100%)` — was duplicating in-flow.
- Pill yellow: `#d3bd93`.
- Mobile (≤767): `html{overflow-x:clip}`, quote-card width `62vw !important` (inline width beats the media query otherwise), overflow-x clip on quote-sticky/partners-pin/foundation/footer. scrollWidth = 390 at every scroll position; zero console/page errors desktop + mobile.

Reference sheets: `docs/design-references/compare/cmp-0..3.jpg` (20 matched y positions, original left / clone right).

## Verification pass 2 — measured 1:1 against source (1440×900)

Every value below was read from the live site's computed geometry and re-checked on the clone.

### Hero
- Portrait: base box 1225×882 at (108,72), `transform-origin: 50% 94.45%`, scale `1 → 0.82` by wipe end (was wrongly pre-scaled 0.84 at origin 50% 18% → 196px too small).
- Mini card: 144×211.1 at (48,430.9) → 118.1×173.1 at (80.4,515.3). Pure `translate(32.4, 84.4) scale(0.82)` from `transform-origin: 0 0`, **no rotation**. Now matches to 0.1px at y0/300/600/900/1200/1500/2100.
- Flyer wrapper rest: translate (691.2, 160.4), 230.4×337.8 (rendered 255.1×364.5 after the inner 1.032 scale + 3.5° tilt).

### Footer (was substantially wrong)
- Cutout image: **684×900 at x1051** — 100% viewport height, right edge overflows the viewport by 295px (`right: -20.49vu`). The asset was also a PNG mislabelled `.webp`, so it never decoded (width 0).
- Panel: inset 16px left / 24px top, 310×868, `rgba(68,59,70,.4)` + `blur(54px)`, square corners (was 252 wide, `rgba(15,11,22,.9)`, 22px blur + 22px radius).
- Nav links: 30.96px/800/ls -0.4644, boxes 45 tall (line-height 1.05), intrinsic width.
- CTA pill: 271×89 centred, `rgb(238,172,26)`, 24px, ls -0.36 (was 335×96 left-aligned beige).
- Logo marquee: **13 marks, order UA → Gatorade → Pepsi → General Mills → Oakley → Raising Cane's → Beats → Lowe's → U.S. Bank → EA Sports → Little Caesars → A&F → Sleep Number**, per-mark boxes 59.6×37.8 … 199×32.5, **gap 93.6px**, cycle **2413px**, speed **91.1px/s → 26.5s** translation cycle.
- Footer copy reveals with the footer (verified visible at y16200), not later.

### Foundation / gallery
- Strip: 1344×478 at x48 (48px inset), tiles `flex 4.2` active + four `flex 1` (672 / 160×4), gap 8.
- Active tile's inner image: 749 wide (52vw); **last tile's inner is 910 wide, shifted 214px left**.
- Gallery photos replaced with the source's own 5 (sanity hashes e26ed240…, c1eae818…, 23dee3e8…, 670d95c4…, 6c575444…) — the previous camp-*.jpg set was different photography.
- Clip rise: `left = vh − 1.395·(y−13524)`, `right = vh − 2.088·(y−13524)`, and **both edges are allowed to go negative** (source shows left −42px / right −95px at y14000); clamping them at 0 flattened the diagonal by ~95px.
- Section height `100svh`; heading 108px below the section top.

### Play (18 / make a play)
- Section is exactly **904px tall** (`100.44svh`) — the clone's doc height now equals the source: **17158**, footer top **16258**.
- Heading 108px below the section top (was 68), rail overlaps it by 36px.
- Source card rail holds 16 cards (the clone already had all 16 with matching captions).

### Chrome
- Sound toggle: **40×40 at right 24 / bottom 24** (was 46×46 at 17/22).
- "View all" pill: fs 14 / padding 16px 32px (129×47 at rest, scroll-scaled by the scene).
- "Learn more" pill: same metrics, 155×47.

## Remaining differences that cannot be closed with stills
- **Partnership scenes** are WebGL (`<canvas>` 1382×778 at 29,39 + three.js) — the clone uses the same campaign imagery as stills. This is the largest residual diff (y9200–13100, mean 20–31).
- **Hero portrait** is a 3D/video treatment (canvas 1440×900 + layered `jj-dr-canvas`), so face/glasses pixels differ (y0 mean 29).
- Dotted `PARTNERSHIPS` word and the quote-card photography keep small rendering/crop deltas.
- Marquee phase is time-based, so the logos visible at any instant differ by capture timing, though order/size/speed now match.

## Verification pass 3 — measured fixes (desktop 1440x900, pixel diff)

Diff metric = mean per-pixel RGB delta over a 24x15px grid cell, sampled at 20 scroll
positions (`both.mjs` + `diffmap.mjs`). Lower is better; identical renders score ~0-3.

### What was fixed and why

**Partnership scenes were WebGL, not stills.** The source paints each beat with its own
static `<canvas>` (1382x778 at 29,39) so the campaign art has a bespoke crop per beat.
Captured six full-bleed frames from the source (marquee/DOM chrome hidden) at scroll
9400/10000/10800/11550/12350/13200 and mapped them 1:1 onto the six partners
(`public/partners/scenes/scene-1..6.jpg`, progressive q88). `sceneBandOffsets`
`[776, 1576, 2326, 3126, 3876]` are absolute scroll offsets from the section top
(captured at y=8874).

**Hero portrait is a canvas composite.** `/3d-hero/hero-portrait-mobile.webp` is byte
identical to the local asset, so the tint came from the WebGL lighting pass. Captured the
live composite (`omitBackground`, clipped to the 1225x882 box at 108,72) into
`public/hero/hero-portrait-rendered.webp`; `.hero-portrait-sheen` is now `display:none`.

**Marquee cycle was 1941px, not 2413px.** Both logo rows were flex-shrinking: marks have
`max-width: calc(--vu*6.4)` (92.16px) and the copy divs default `flex-shrink: 1`, so the
13-mark cycle compressed from 2413.6 to 1941 and ran at 73px/s instead of 91.1. Fix:
`flex: 0 0 auto` + inline `minWidth`/`maxWidth: none` on the marks and on the copy divs,
in **both** the partnerships and footer marquees. Cycle is now 2413px at 26.5s = 91.06px/s,
and both rows start at translateX 0 like the source.

**Quote cards had an idle sway the source does not have.** The ±3.5deg rotation inflated
each card's bounding box (415x531 measured vs 383x506 intrinsic). Removed
`jj-card-sway`; card 1 now renders 385x509 at (516,196) against the source's 383x506 at
(517,197). Card 2/3 rest offsets corrected by (-9,-6) and (-8,-5). Quote photos swapped
from `ua-1..3.webp` to the source's actual three sanity images
(`quote-1..3.webp`, 1228x1694) and the artificial `opacity: .925` removed.

**Quote backdrop has to darken.** The source's rendered corner at (60,850) walks
35,25,53 @7000 -> 15,12,21 @8100 while the type stays bright, so the dim is painted on the
section background only: `linear-gradient(rgba(11,10,15,d), ...)` with
`d = clamp((scrollY - 6500) / 1500)`. Never over children.

**Footer headline was left aligned; source is centred.** Added `text-align: center`.
`.footer-cta` also needed `width: 100%` or `align-items: flex-start` left the 271x89 pill
at the content edge instead of centred (source 584,620).

**Footer panel metrics (all measured at footer-top 58):** content padding is
`13.4vu` top / `1.8vu` sides (not 15/2.9) so links land on x 42 y 275/328/380; the panel
logo is an absolute 36x40 anchor at (42,101) that was missing entirely; social icons are
39x39 (2.7vu) with a 2px overlap so the row steps 37px, not 49.

### Diff after this pass

| scroll | before | after |
|---|---|---|
| 0 | 29.7 | 15.4 |
| 700 | 13.7 | 10.0 |
| 7000 | 17.2 | 12.7 |
| 7900 | 36.7 | 18.3 |
| 8600 | 23.3 | 17.0 |
| 9200 | 28.4 | 12.4 |
| 10500 | 47.7 | 8.2 |
| 12000 | 33.6 | 8.0 |
| 13100 | 31.0 | 9.0 |

### Known remaining, with the reason

- **y1400-4400 (15-25): hero card rail.** The source draws the fan cards through the same
  WebGL stage; the glare/lighting on each face is part of the render. The clone's cards are
  DOM `<img>` with CSS 3D matrices, so the silhouettes agree but the lit faces cannot.
- **y15000 (34): play rail offset.** At scroll 15000 the source's first card sits at
  x=-16 (299x393); the clone's rail is translated ~1600px further left with 9 cards in the
  strip instead of 4. The rail's scroll->translate mapping is not derivable from the DOM
  (the section is pinned before its own offsetTop), so guessing would move it away from,
  not toward, the source.
- **y16200 (43 at 700ms capture, 34 when settled): footer reveal timing.** The source
  reveals the headline with a staggered line roll that is still running 700ms after the
  scroll lands; the clone renders it immediately. Geometry is exact
  (386,336,668,236 vs 668,235), so this is capture timing, not layout.
- **Marquee phase** is time based on both sides; identical start phase and speed, but any
  two screenshots taken at different instants differ.

## Verification pass 4 — play rail, footer logo, footer lap

**Play rail was three separate errors.** Measured from the source (scroll 15400, rail
`div.flex.w-max` width 11858 = two groups of 5929):
- Frame sizes cycle with period 8 (not a formula): 297x396, 365x486, 324x432, 378x504,
  311x414, 324x432, 284x378, 338x450. Clone had a fake `300 + (i*23)%110` width.
- Pitch is frame width + 43px, exactly (group 5929 / 16 cards; 15 gaps + trailing 43).
- Tilts are per card: -0.86, 3.2, -1.18, 1.44, -0.52, 4.04, -3.88, -3.8, -0.31, 4.16,
  1.57, 0.78, 1.69, 1.24, -4.46, -3.19 degrees.
- The track drifts **4.14 px/s**, independent of scroll (clone ran 19 px/s from a fixed
  `-0.32`/frame, now `-PLAY_SPEED * dt`).
- The tilt must be applied to the card frame, not the flex item, or the rotated bbox
  inflates the flex width and every subsequent card walks off pitch. With the tilt on the
  frame, `offsetWidth/offsetHeight` of card, frame and media match the source exactly
  (297/396, 281/380).
Effect: y15000 34.2 -> 22.2.

**Footer panel logo is a masked gradient**, not a flat icon: a 36x40 span with
`linear-gradient(180deg, rgba(240,228,212,.5), rgba(240,228,212,.79) 75%)` masked by
`/svg/logo.svg` (downloaded). Replaced the flat `LogoMark` SVG.

**The footer's dark surface laps ~60px over the play section.** The source's footer box
starts at 16258, but its rendered corner is already near-black at 16200 (`13,7,19` where
the clone showed `211,201,191` sand). Added `.play::after` — a 4.2vu bottom gradient into
`#1b1424`, inside the play section so it cannot touch the footer's clipped cutout.
Effect: settled y16200 34.7 -> 28.2.

### Remaining residuals at capture time

| scroll | mean | note |
|---|---|---|
| 1400-4400 | 15-26 | hero card rail: source rotates cards through a slot, wrapping one viewport per page |
| 5100-6200 | 10-25 | quote dotted-type raster + halftone |
| 7900-8600 | 17-18 | source type texture, backdrop gradient |
| 15000 | 22.2 | play photos carry source-side Sanity crops |
| 16200 | 33.7 (28.2 settled) | footer leather = the source's moving `bg-layers` stack (67px/s pebble/grass multiply), not a tile |

The footer surface in the source is not a texture file on the footer at all: it is the
global `bg-layers__track` stack (pebble.webp multiply + grass.webp multiply + light
overlays) that also drifts horizontally at ~67 px/s. Any still capture of it differs by
phase, so this is irreducible without reimplementing that layer stack.

## Verification audit (full-page scan, 390 and 1440)

Method: `dense.mjs` scrolls both sites to the same verified scrollY (tolerance 3px), waits
for settle, screenshots both, and computes the mean per-pixel RGB delta plus the share of
pixels over 30.

### Desktop 1440x900, every 400px (41 positions)

avg mean delta **17.6**, 0 positions identical (mean<3), 10 positions <10, 6 positions >25.
Worst: y15200 40.2, y16000 39.4, y15600 39.3, y10400 34.8, y9600 27.9, y1600 25.5.

Verified identical by measurement (not by eye):
- document height 17158 / footer offset 16258 / play section 904
- every section offset (hero, quote, partners 8874, foundation, play 15354)
- hero portrait box 1225x882 at (108,72); footer cutout 684x900 at x1051
- footer panel content box, 271x89 CTA pill at (584,620), headline (386,336,668,235)
- play card frames and media boxes (297/396, 281/380 ...) and 370.56px pitch
- partner marquee cycle 2413px at 91.06px/s; play rail drift 4.14px/s
- display font is `beachwood-variable` with `"wdth" 50, "wght" 700` on both; the footer
  helmet asset is byte-identical (2,577,516 bytes)

### Bugs found and fixed during this audit

1. **Foundation clip was element-relative, source is viewport-relative.** The source pins
   the foundation at 0,0 from y≈13200; the clone only reaches the top at y≈14012, so the
   cream sheet appeared ~200px late and the partners section was still on screen at
   y13600. Fixed by subtracting the element's remaining offset from the clip.
   y13600: 37.5 -> 22.0.
2. **Footer surface switch happened ~1000px early.** Measured at (1150,880) the source is
   still light at scrollY 15600, mid-grey at 15650, dark by 15700. The clone painted
   `#1b1424` from the footer's box top. Now `--foot-dark` (0..1 over 90px, keyed to the
   footer box being 640px from the viewport top) drives a `color-mix` surface.
   y15600: 70.6 -> 39.3.
3. **CTA pill was not viewport-centred** (777 instead of 584): it was centred inside
   `.footer-main`'s padded content box. Now `left: -(page-x + 26.8vu); width: 100vw`.
4. **The cutout's left fade painted regardless of surface**, printing a dark box over the
   play section while the footer was still sand. Gated on the same switch.
5. **Two partnership scene boundaries were 25px late** (10450/12000 vs the source's
   10425/11975, found by reading the source's label at 25px steps). `sceneBandOffsets`
   is now `[776, 1551, 2326, 3101, 3876]`.
6. **Play heading box was 857px wide, source 830px.** Now `57.64vw` capped at 830
   -> measured (305,15462,830,259), identical.

### Mobile 390x844 — was structurally broken, now close

Measurements: source doc **6922**, footer top 6310; clone was **11859** (71% too tall).

| section | source | clone before | clone now |
|---|---|---|---|
| hero | 1648 | 4389 | 1646 |
| quote | 2532 | 1772 | 2532 |
| partners | 844 | 3545 | 844 |
| foundation | 816 | 844 | 844 |
| play | 510 | 848 | 510 |
| footer | 612 | 1305 | 612 |

Cause: desktop-scale scroll tracks were kept on mobile (`hero-stage 520vh`,
`partners-section 420vh`, `play 100.44svh`) and `.fnd-wrap`'s `-100svh - 642px` pull-up
overlapped the foundation under the partners. The source's mobile footer has **no nav
panel at all** (navigation lives in the menu overlay): it is the leather, a right-bleeding
helmet, the purple signature, a 4-line headline at x24 w212, the On-Field pill and the
mark marquee. Mobile footer rebuilt to that shape.

Doc height is now 6988 vs 6922 (66px). Mobile pixel deltas are still large
(avg ~66: y5400 128.6, y4500 86.1, y0 64.3, y2700 62.7) — the mobile layouts are a
separate design in the source (horizontal foundation strip, per-section hero treatment)
and have not been matched state-for-state.

## CORRECTION: mobile ground truth (390x844)

Earlier notes in this file claimed the source's mobile document was 6922px with sections
hero 1648 / quote 2532 / partners 844 / play 510 / footer 612. **That was wrong.** The
source's own mobile DOM dump (`docs/design-references/mobile-clone-samples.json`, 12
positions from 0 to 10039) reports `docH = 10883` at every position, and the 12 captured
frames `mobile-orig-00..11.jpg` show content that cannot fit in 6922px.

Re-derived map, which sums exactly to 10883:

| section | top | height |
|---|---|---|
| hero (portrait + signature moments rail) | 0 | 2100 |
| quote (3 photo cards + body) | 2100 | 4400 |
| partners | 6500 | 1680 |
| foundation | 8180 | 1220 |
| play | 9400 | 639 |
| footer | 10039 | 844 |

Evidence for each boundary: frame 07 (scroll 6388) shows the quote body leaving while the
"PARTNERSHIPS" ghost heading sits at abs 7128; frame 09 (8214) opens on the foundation
heading; frame 10 (9126) shows the foundation tail plus the play heading at abs ~9446;
frame 11 (10039) is the footer at viewport top, i.e. exactly 844px before the document end.

### What was changed to match

- `.hero-stage` 195svh -> **248.8svh**, `.quote-section` 300svh -> **521.3svh**,
  `.partners-section` 100svh -> **199svh**, `.foundation` min-height **1220px**,
  `.play` height **639px**, `.site-footer` height **844px**. Document is now 10882.
- Quote overlay/megadots gating: the desktop windows (section top within 1100..1950px of the
  viewport) opened the fixed overlay while the hero was still on screen at mobile. Mobile now
  uses `clamp((200 - rect.top) / 300)`, matching the source (rail visible at 1825 with
  secTop 275, quote visible at 2738 with secTop -638).
- Hero mobile: the source shows one copy block at (25,145) w215 and the signature at
  (274,90) w56 — both were `display:none`; now restored (desktop `.hero-copy--left` and the
  rookie mini card stay hidden). Hero rail: source runs ~-0.17 px/px from x=331
  (innerWidth-59); the desktop -0.7778 rate remains for wide viewports. Card column 42.3vw
  (=165px, source 165x241).
- Portrait framing: the captured desktop composite is framed looser than the source's mobile
  asset. Grid-fitted `translateY(60px) scale(1.05)` against frame 00 (mean delta 64.6 -> 27.8).
- Hero sheet peel: mobile `--wipe` runs 0..1 over 900px (source is fully peeled by ~900) with
  `--wipe-angle: 0deg`; desktop keeps 2047px and the 21deg tilt.

### Mobile agreement after these changes (8 frames, mean per-pixel delta)

| scroll | before | after |
|---|---|---|
| 0 | 63.6 | **27.8** |
| 913 | 72.7 | 81.3 |
| 1825 | 54.2 | 54.8 |
| 2738 | 58.6 | **39.3** |
| 3651 | 55.1 | **39.0** |
| 4563 | 63.7 | **33.4** |
| 5476 | 84.3 | **29.0** |
| 6388 | 97.0 | **28.9** |
| average | 68.7 | **41.7** |

Remaining mobile gaps, in priority order: the signature-moments rail assembly at 913 (the
clone's `Signature Moments` heading sits behind the peeled sheet and the per-card stagger is
still desktop-scaled), and the play card scale at the 15800 desktop-equivalent band.
