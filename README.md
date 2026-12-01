<div align="center">
  <img src="public/one-piece/footer/straw-hat-emblem.webp" width="56" height="56" alt="" />
  <h1>One Piece Inspiration</h1>
  <p>A scroll-driven fan site inspired by the world of <em>One Piece</em>.</p>
  <p><a href="#run-locally">Run locally</a> · <a href="design.md">Design system</a></p>
</div>

![Desktop homepage showing Luffy in his Elbaf outfit, with amber video reflections in his glasses and a gold-framed Gear Five card.](docs/readme/hero.jpg)

Scroll past Luffy’s portrait and the gold Gear Five card moves into **Signature Moments**. From there, open a scene, flip through Grand Line character art, or drag through The Cast gallery. On phones, the cards are arranged in swipeable rails.

## Explore the site

| Section | What to look for |
| --- | --- |
| **Home Port** | A skippable intro montage and a muted anime reflection inside Luffy’s glasses. |
| **Signature Moments** | Gold-framed cards for Gear Five, Zoro’s Nothing Happened, Sanji’s Ifrit Jambe, Robin’s I Want to Live, and Shanks Ends the War. Each opens its matching clip. |
| **Grand Line** | Six featured compositions, from Kizaru’s kick to Uta’s portrait set. |
| **Straw Hat Crew** | Face-centered portraits that switch from sepia to color as you move through the strip. |
| **The Cast** | A draggable reel of character portraits in tilted, ivory-colored frames. |

The soundtrack starts when you turn on sound and pauses while a Signature Moments clip is open. The menu and video player support keyboard navigation, and reduced motion skips the intro and keeps the glasses reflection still.

## Run locally

Use Node.js 22 or newer and npm.

```bash
git clone https://github.com/oxBinaryBrain/One-Piece-Inspiration-website.git
cd One-Piece-Inspiration-website
npm ci
npm run dev
```

Open [the local preview on port 3000](http://localhost:3000). Artwork, fonts, video, and audio are served from `public/`.

To check and serve a production build, run the commands below. The production preview opens on port 3001.

```bash
npm run build
npm run typecheck
npm run start -- -p 3001
```

## Project guide

Built with **Next.js App Router**, **React**, and **TypeScript**. Tailwind CSS and custom styles handle the layouts and motion, with Lenis for smooth scrolling.

| File | What it holds |
| --- | --- |
| [`design.md`](design.md) | Colors, type, motion, and a guide for adapting the site to a mobile app. |
| [`src/lib/content.ts`](src/lib/content.ts) | Moment cards, character galleries, and navigation labels. |
| [`src/components/`](src/components/) | The hero, section layouts, overlays, and media controls. |
| [`src/app/globals.css`](src/app/globals.css) | Theme tokens, textures, responsive styles, and animation rules. |
| [`public/`](public/) | Local artwork, fonts, sound effects, and video. |

## Credits

This is an unofficial fan project. The scroll-driven presentation draws on the Justin Jefferson website. The artwork notes document sources for the character galleries. [Design reference](https://jjettas.com/) · [Artwork sources](docs/research/ONE_PIECE_ART.md)
