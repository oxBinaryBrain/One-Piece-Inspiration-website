# Partnerships Specification

- **Target file:** `src/components/Partnerships.tsx`
- **Screenshot:** `docs/design-references/seq-10-y6503.png` … `seq-13-y8454.png`
- **Interaction model:** scroll-driven crossfade inside a 660vh pinned pane; dots are click-to-jump.

## Styles
- pane `#0b0a0f` + pebble screen .30.
- word: display 17.5vu, `#443184` with `pebble.webp` through `background-clip:text`, translate `-22vw → -32vw`.
- scenes: absolute inset 0, centered, `opacity 0→1` 0.55s ease-editorial.
- paired polaroid: bone frame, padding `clamp(8px, .7vu, 14px)`, aspect 1134/1419, heights 91% / 88%, rotate -4deg / 2.5deg.
- single images: cover (Pepsi 1440×1089, Oakley 1200×1200) or contain (GM 2223×1986, Beats 2000×1600).
- meta: left 3vu, bottom 9vu; dots 8px (active 34px), name 20px/800, copy 14px/1.5 @72%.
- VIEW ALL: bone pill, right 3vu, bottom 9vu.
- marquee: 80s linear, marks 3.4vu tall, `mask-image` logos on `#6c6076`.

## Content (verbatim)
1. Under Armour — "The signature partnership. Justin is the face of Under Armour football — custom game-day cleats, design sessions at UA headquarters in Baltimore, and a say in where the footwear goes next."
2. Gatorade — "Long-running hydration partner, with Gatorade campaigns, sideline visibility, and a recurring slot in their game-day rotation."
3. Pepsi — "National Pepsi campaigns — suiting up in the gladiator arena alongside Megan Thee Stallion and crashing tailgates with Josh Allen."
4. General Mills — "Cereal-box royalty — Cinnamon Toast Crunch covers, the limited-edition Griddy Toast Crunch, Justin's own Jettas Mix, and aisle-side spots with Terry Crews."
5. Oakley — "Lifestyle and performance eyewear collaboration with Oakley, from training visors to off-field shades."
6. Beats — "Game-day arrivals run through Beats — Powerbeats campaigns and the custom iced-out pairs Justin wears through the tunnel."

## Responsive
≤767: 420vh, word 22vw, scene 38svh, meta stacked above the marquee, dots 6px.
