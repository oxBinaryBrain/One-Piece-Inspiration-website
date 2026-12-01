# ONE PIECE design system

A mobile handoff for the ONE PIECE website. The site pairs oversized condensed type with framed anime stills, dark pebbled surfaces, and sand-colored gallery sections. The imagery carries the story. Interface labels are short and practical.

## Visual identity

- Alternate dark scenes for action and video with light sand sections for browsing portraits. Use a diagonal edge between major scenes to echo the hero transition.
- Use a Straw Hat emblem beside the compact ONE PIECE wordmark. Let the emblem stay colored and switch the wordmark and interface icons between ink and bone to suit the background.
- Keep the gold frame specific to Signature Moments. Use warm ivory borders and slight, varied rotations for polaroids. Crew portraits use edge-to-edge crops with the faces in focus.
- Tile the pebble texture as a subtle surface detail. Give headings and controls a solid backing or a scrim where texture or footage weakens legibility.

## Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#0B0A0F` | Dark canvas, Signature Moments, scene gaps |
| Deep ink | `#171220` | Menu, dark buttons, text on light surfaces |
| Smoke | `#1E1A2A` | Raised dark surfaces and media placeholders |
| Bone | `#F4EFE6` | Primary dark-mode text, icons, ivory frames |
| Sand | `#D3C8BA` | Straw Hat Crew and The Cast backgrounds |
| Deep purple | `#2C1352` | Display headings on sand |
| Rich purple | `#4F2BAB` | Secondary interaction accent |
| Muted purple | `#A9A1B5` | Secondary text on dark surfaces |
| Lavender | `#9E6DE9` | Selection and supporting accents |
| Gold | `#D4A24A` | Collectible frame detailing |
| Bright gold | `#F2C766` | Frame highlights |
| CTA yellow | `#EEAC1A` | Primary action such as View Moments |

Use bone on ink, deep ink on sand or CTA yellow, and deep purple on sand. Their flat-color contrast ratios are approximately 17.2:1, 11.1:1, 9.2:1, and 9.6:1 respectively. Check actual contrast again wherever text overlays textured surfaces or moving imagery. The purple lettering behind Grand Line artwork is decorative. Keep the selected character name readable in a separate label.

## Typography

| Role | Website face | Recommended mobile type |
| --- | --- | --- |
| Display | Beachwood Variable, usually width 50 and weight 700 | 42–56 for feature titles and 30–40 for section titles. Uppercase with tight tracking. Wrap long titles deliberately. |
| Heading and controls | ABC Diatype Heavy, mapped to weight 800 in CSS | 20–24 for card and character names. Use 14–16 for button labels. |
| Body | ABC Diatype Regular, weight 400 | 16–17 with line height around 1.5. |
| Metadata | ABC Diatype Mono Medium, weight 500 | 12–13 for arc and episode tags. Use uppercase and modest tracking. |

These mobile sizes are starting values in points on iOS or scalable pixels on Android. Let body copy, labels, and interactive layouts respond to system text scaling. Use platform-supported font files and keep system sans-serif and monospace fallbacks. If Beachwood is unavailable, choose a condensed display face that can fit the section names without stretching them.

## Mobile layout and components

Use a **24-unit outer gutter** and an **8-unit spacing grid**. Use 12–16 units between cards and 24–32 between component groups. Keep interactive chrome inside the safe area even when hero artwork bleeds to the device edges. Give buttons and carousel indicators at least 44 pt on iOS or 48 dp on Android of touch area, including padding around tiny dots.

| Pattern | Website reference | Mobile app adaptation |
| --- | --- | --- |
| Home Port hero | Front-facing Elbaf Luffy on a pale field, with faint ONE / PIECE type behind him and an amber reflection in his glasses | Use a portrait-led opening screen. Keep the face near the horizontal center and plan the crop for narrow and tall phones. Keep the logo and navigation legible over the art. |
| Signature Moments | Gold-framed portrait cards with title, arc, episode, and a circular play control | Use a horizontal snap rail with cards about two-thirds of the viewport wide. Keep part of the next card visible. Give the whole card a play action and open the clip in a native media view titled with the moment name. |
| Grand Line | Dark textured stage, purple background title, and one featured composition at a time | Use a swipeable pager with a visible character label and an elongated active indicator. The current order is Kizaru, Shanks & Sanji, Luffy, Grand Line Crunch, Zoro, and Uta. |
| Straw Hat Crew | Sand background, face-centered portraits, active image in color | Use one selected portrait at a time with a preview of the next. Bind the name and color treatment to the snapped item. Keep a per-image focal point so eyes and face stay visible at every crop width. |
| The Cast | Ivory-framed, slightly tilted portraits on sand, with names on the cards | Retain the polaroid treatment in a horizontal gallery or two-column browse screen. Keep character names visible in the resting state since phones have no hover. |
| Set Sail | Dark end panel, cropped Killer artwork, and yellow View Moments button | Use it as an end-of-feed callout with one action. Let the art sit at the edge and leave a clear area for the button. |
| Navigation and sound | Compact emblem, hamburger, full-screen menu, and circular sound toggle | Use the app's native modal or screen transition for the menu. Label the sound toggle and expose its on/off state. Keep it clear of bottom navigation and the home indicator. |

The website navigation reads **Home Port · Moments · The Cast · Straw Hat Crew · Grand Line · Captain's Log · Contact**. Use these names where the corresponding screens exist. Keep the first-level destinations easy to reach and reserve **Captain’s Log** and **Contact** for secondary navigation if space is tight.

## Motion, video, and sound

- **Intro.** The website plays a roughly six-second muted montage once per tab and offers **Skip Intro**. In the app, play it at most once per app session, make Skip available before the first frame, and reveal Home immediately if skipped, unable to play, or reduced motion is enabled.
- **Lens reflection.** The website plays a 3.25-second muted Zoro and Gear Five Luffy loop behind the glasses rim. On the `1225 × 882` portrait, the reflection box starts at `38.857%` from the left and `32.426%` from the top. It occupies `22.449%` of the portrait width and `11.224%` of the height. Use the lens polygon in `.hero-lens-reflection` for the final mask, and transform the mask, video, and portrait together. Reveal the video only after it plays, pause it offscreen or in the background, and retain the still reflection for reduced motion or playback failure.
- **Scroll.** The desktop hero peels away and hands off the small gold card to the moments rail. The mobile site already uses a simpler diagonal ending followed by a swipeable rail. Use that simpler arrangement in the app and let vertical scrolling remain native.
- **Timing.** The web uses 200 ms button feedback, a 240 ms lens fade, roughly 500–700 ms for carousel and portrait changes, and an 800 ms menu reveal. For app controls, use 120–200 ms feedback. Use 200–350 ms for standard screen transitions. Keep longer reveals for optional storytelling moments.
- **Overlays.** Put initial keyboard or accessibility focus on Close, return it to the opener when dismissed, and use the platform’s back and media controls. Captions should be available for video dialogue.
- **Sound.** Start with sound off. The website uses a low-volume Gear Five soundtrack loop through the sound control. Pause background music while a Signature Moments clip is open and resume it only when the user’s sound setting is still enabled. Pause media when the app backgrounds and load full clips on demand.

## Asset map

Paths below are relative to the website project. Use app-approved artwork, marks, footage, and fonts when distributing the mobile app.

| Asset | Website path |
| --- | --- |
| Straw Hat emblem and favicon mark | `public/one-piece/footer/straw-hat-emblem.webp`, `public/svg/straw-hat-skull.svg` |
| Elbaf portrait and masked reflection clip | `public/one-piece/hero/luffy-elbaf.webp`, `public/one-piece/hero/lens-reflection.mp4` |
| Scene materials | `public/textures/pebble.webp`, `public/textures/paper-grain.webp`, `public/footer/texture.webp` |
| Gold card frames, moment stills, and video clips | `public/cards/`, `public/one-piece/moments/`, `public/video/moments/` |
| Crew portraits and Grand Line art | `public/one-piece/foundation/`, `public/one-piece/partnerships/` |
| Footer art | `public/one-piece/footer/killer-footer.webp` |
| Intro and soundtrack | `public/video/intro.mp4`, `public/audio/gear-five.m4a` |
| Font references | `public/fonts/beachwood.woff2`, `public/fonts/body-regular.woff2`, `public/fonts/body-extrabold.woff2`, `public/fonts/mono-500.woff2` |

The source files define the exact values and behavior. [shared styles](src/app/globals.css), [mobile Moments styles](src/components/mobile-moments.css), and [character, card, and navigation data](src/lib/content.ts).
