# HeroStage Specification

- **Target file:** `src/components/HeroStage.tsx` (+ `DotEighteen.tsx`)
- **Screenshot:** `docs/design-references/seq-00-y0.png` … `seq-09-y5853.png`
- **Interaction model:** scroll-driven inside a 620vh section with a 100svh sticky pane.

## DOM structure
stage → pin → (pebble underline, moments[field lines + yard numbers + word + cards], halftone 18,
quote-dots overlay, hero window[base, pebble, light-01, marquee words, portrait, wordmark, mini card, side copy, signature, scroll hint])

## Computed styles (1440×900)
- pin: height 100svh, overflow clip, background `#0b0a0f`.
- pebble overlay: `screen`, opacity .34.
- hero window base `#efe9e1`; pebble multiply .30; `light-01` soft-light .45.
- wordmark SVG height 1.35vu (~19px), top 2.7vu, colour `#171220`.
- portrait: height 98%, bottom offset -6% (1225×882 at 1440, matching the source).
- side copy: 196px wide, 15.1px/1.45, bottom 9.6vu, left/right 3.3vu.
- mini card: width 10vu (144px), bottom 18vu, rotate -1.5deg, shadow `0 22px 44px -18px rgba(10,4,24,.55)`.
- signature: the site's own Lottie signature baked to `/svg/signature.svg`, 205px wide, right 3vu, bottom 17.9vu.
- `SIGNATURE MOMENTS`: display 21.8vu, `#2f1c5e`, top 0, scaled 0.9 → 1.25 with the card phase.
- cards: 16.2vu wide, 1036×1519 art + label; label 23vu centred, mono 0.12em; y slots `[17.5%, 39%, 10%, 24%, 6%]`.
- field: 7 rules at 5% bone; nine yard numbers 9vu on a 34vw pitch starting at -16vw, 7.5% bone.
- yard numbers: display 11vu at 6% bone opacity; 9 vertical rules at 10% bone opacity.

## States (see BEHAVIORS.md for the phase table)
wipe → hero copy fade → cards travel → halftone 18 → halftone quote.

## Assets
`/hero/hero-portrait.webp`, `/cards/*.webp`, `/textures/pebble.webp`, `/textures/light-01.webp`,
`/svg/justin.svg`, `/svg/jefferson.svg`.

## Text (verbatim)
- h1: Justin Jefferson
- Left: "The 2020 first-round pick out of LSU who rewrote the record books — the rookie card that marked the start of a generational career."
- Right: "From a St. Rose, Louisiana to the Met Gala runway. Every move Justin makes carries intention, style, and a story you don't see on the field."
- Cards: THE PEACH BOWL / 14 REC · 227 YDS · 4 TD; SINGLE SEASON RECORD / 88 REC · 1,400 YDS · 7 TD;
  THE CATCH / 4TH & 18 · 32-YARD ONE-HANDED GRAB; OFFENSIVE PLAYER OF THE YEAR / 128 REC · 1,809 YDS · 8 TD;
  PRO BOWL SELECTION / 4× SELECTION · 2020–2024.

## Responsive
- ≤767: stage 470vh, cards 42vw with slots `[10%,44%,16%,36%,6%]`, spacing 46vw, side copy / mini card hidden.
