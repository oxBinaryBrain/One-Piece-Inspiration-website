# MakeAPlay / Foundation / Footer / Chrome Specification

## MakeAPlay — `src/components/MakeAPlay.tsx`
- Sand `#d3c8ba` + pebble screen .5.
- Heading: display `clamp(34px, 6.1vw, 96px)`, `#2c1352`, two nowrap lines, centred.
- Rail: duplicated track (infinite wrap), auto-drift 0.32px/frame, pointer drag with 0.35 velocity carry.
- Card: bone frame, padding 6px, shadow `0 34px 90px -28px rgba(10,4,24,.6)`, width `300 + (i*29 % 160)px` capped at 64vw, aspect from source.
- Cap: bottom gradient `rgba(8,4,18,.82) → transparent`, 14px bone, arrow-up-right icon, opacity 0→1 on hover.
- 16 items (captions verbatim): All-hands at UA HQ, White on white road game, Paris all white,
  Justin in a sparkly suit, JJets camp days, Suited for the honors, Big in Shanghai, On set with Pepsi,
  Tuileries off duty, Touchdown U.S. Bank, Paris tailoring, Paris streets, Rain check Paris,
  Maracanã moment, Death Valley nights, Tokyo drip.

## Foundation — `src/components/Foundation.tsx`
- `#d3c8ba` + pebble screen .5; heading display `clamp(38px,6vw,96px)` `#2c1352`, 2 lines.
- Strip: 5 tiles, gap 8px, height `min(46svh,480px)`, active `flex-grow 4.2`, 700ms.
- Footer row: h3 "The JJets Foundation" 22px/800, copy "Justin's Foundation that delivers a true impact in the community."

## Footer — `src/components/SiteFooter.tsx`
- `#1b1424` + `footer/texture.webp` soft-light .55 + purple radial glow.
- Headline: "Records were made / to be broken", display `clamp(40px,6.35vw,98px)`.
- CTA pill: yellow `#eeac1a`, 26px, lavender dome hover.
- Helmet cutout `footer/helmet.webp`, height 82%, right aligned.
- Glass panel: `rgba(18,14,26,.96)`, blur 28px, radius 26px, 7 links, cleat, 4 social icons, legal.
- Partner mask marquee along the bottom.

## Chrome — `src/components/SiteChrome.tsx`, `MenuOverlay.tsx`, `Preloader.tsx`
- Fixed mark (2.9vu) + hamburger (1.1vu). `--logo-color` follows the section at the viewport centre.
- Sound toggle: 46px dark circle with 5 bone bars.
- Menu: ink `#1a0e30` + pebble, clip-path reveal 0.8s, display links, Close + Escape.
- Loader: ink-deep panel, brand bottom-left, `%` counter in display, slides up after 100%.
