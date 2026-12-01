# ONE PIECE

An anime-themed preview with a scroll-driven hero, Signature Moments cards, a Partnerships carousel, a Foundation photo strip, and a draggable gallery.

## Run locally

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run start -- -p 3001
```

The preview serves its artwork, media, and fonts from `public/`. Navigation opens local section pages. Contact details, social links, credits, and legal copy are placeholders.

- `src/app/layout.tsx` holds the site metadata.
- `src/app/[section]/page.tsx` renders the linked section pages.
- `src/lib/content.ts` holds the gallery and carousel data.
- `src/app/globals.css` holds the shared styling.
- `docs/research/` contains historical design references, including the earlier source-site comparison.
