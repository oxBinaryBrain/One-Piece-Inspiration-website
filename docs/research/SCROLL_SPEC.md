# Scroll specification — measured on jjettas.com at 1440x900

Everything below is measured, not estimated: both sites are scrolled to the same
`scrollY` (verified to +-3px), then each landmark's `getBoundingClientRect()` is sampled
every 100px. `slope` is d(rect.y)/d(scroll): `0.00` = pinned, `-1.00` = normal document
flow, `-2.40` = moves twice as fast as the scroll.

Tooling: `landmarks.mjs` (sampler), `ana.mjs` (segmenter), `lm-orig.json` / `lm-clone.json`
(raw series, 163 samples x 12 landmarks each).

## 1. Document map (identical on both)

| item | value |
|---|---|
| document height | 17158 |
| hero stage track | 0 .. 5800 (100vh pin, content pinned at y=0) |
| quote section | pin 5800 .. 7900, then releases |
| partners section | top 8874, height 6480 (6 beats) |
| scene band boundaries | 8874+776=9650, +1551=10425, +2326=11200, +3101=11975, +3876=12750 |
| foundation | top 13812, height 100vh |
| play section | top 15354, height 904 |
| footer | top 16258, height 900 |
| hero card rail rate | -0.7778 px per px of scroll (both sites) |

## 2. Pin / stack map (source) vs clone

| landmark | source | clone | delta |
|---|---|---|---|
| hero headline h2 | pinned y=0 from 0 to 5800, then -0.50, then -1.00 | identical | none |
| hero card column y | static ~155 for 0..5800 (only the CSS float animation moves it, +-1.3%) | 154..159 | none after removing the flyer |
| quote headline | pinned y 303.5 -> 269 over 3900..4800, pinned 4800..5300, **bell 5300..5800** (-1.25 then +0.50/+0.35/+0.25/+0.10), then pinned | pinned 255.8 throughout, **bell 5100..5700** (-0.30/-0.55/-0.40 then +0.25/+0.65/+0.35) | **200px early, wrong profile, resting y 48px low** |
| quote body | **ramp 3800..5800**: y 3183 -> 682.9, slope decaying -2.40, -2.30, -2.15, -2.00, -1.90, -1.75, -1.65, -1.50, -1.40, -1.25, -1.15, -1.00, -0.90, -0.75, -0.65, -0.50, -0.40, -0.25, -0.15 (ease-out); pinned 682.9 after | **no ramp** — pinned 681.3 from 0 | **missing animation (2500px of travel)** |
| footer headline | -1.00 throughout | identical | none |
| footer cutout | -1.00 throughout | identical | none |
| foundation h2 | **pinned y=96 from 8900 to 14400** (parked under the partners section), then -0.45, then -1.00 | pinned from 13900 at y=106.5 | **pin starts 5000px late** |
| foundation strip | **pinned y=0 from 7700 to end** (snap: -15.30 over one 100px step) | pinned from 13900 at y=257.9 | **pin starts 6200px late, 258px low** |
| play first card | -1.00 until 14400, **snap to y=0 at 14400** (-15.05 for one step), then pinned | -1.00 throughout, no pin | **missing pin from 14400** |
| play h2 | -1.00 with a wobble at 14600..14800 (-1.15, -1.05); top at 15486 | -1.00, no wobble; top at 15462 | 24px high, wobble missing |

## 3. What that means structurally

The source does not scroll the foundation and the play section into view — it **pins them
under the sections that come after**:

- the foundation strip is already pinned at y=0 from scrollY 7700, i.e. while the
  partners section is still on screen, and its heading sits at y=96 from 8900;
- the play section's content pins at y=0 from 14400 and the footer then covers it.

The clone instead lets both scroll normally and reveals the foundation with a rising
clip (`.foundation` + `--foot-dark`). The visible result is close (section offsets and the
rise diagonal are correct), but the *stack* differs, which is why the play/footer band
(15200..16000) still measures 34-40 mean pixel delta.

## 4. Verified identical scroll behaviours

- hero headline pin + release (0..5800 at y=0, then -0.50, then -1.00)
- hero card rail horizontal rate -0.7778 px/px
- hero card column vertical position (154..159 vs 158.9)
- mini card wipe: both 48/431/144x211 at scroll 0 -> 73/497/124x181 at 1600, within 1px
- footer headline and cutout: pure document flow, identical
- foundation rise diagonal: starts at 13524, left 1.395 px/px, right 2.088 px/px
- partner marquee: 2413px cycle at 91.06 px/s
- play rail drift: 4.14 px/s (time based, both)
- footer surface flip: light at 15600, dark by 15700 (90px window)

## 5. Changes made against this spec

| # | behaviour | before | after | measured result |
|---|---|---|---|---|
| 1 | quote body parallax | none (fixed at 681.3) | `translateY(2502 * (1-p)^1.85)`, `p = (scrollY-3800)/2000` | source 3183->682.9 vs clone 3183.3->681.3; deltas <=3.2px from 3800 to 7000 (was 2502px out) |
| 2 | quote heading resting offset | 255.8 flat | `translateY(48*(1-rise))` written before the near-gate | 303.8 vs source 303.5 at scroll 0..3800; 132.2 vs 132.6 at the 5400 peak; 255.8 vs 254.3 after |
| 3 | near-gate ordering | heading/body transforms only written when the section was "near" | written unconditionally | both now track from scroll 0 |
| 4 | hero "flyer" card | extra image flying -245,455 -> 680,153 over 0..1200 | **removed** (the source has no such element; its rail simply carries all five cards) | hero card column 154..159 vs source 158.9 |
| 5 | mobile scroll tracks | hero 4389, partners 3545, play 848 | hero 1646, partners 844, play 510 (source 1648 / 844 / 510) | mobile doc 6988 vs source 6922 |

## 6. Per-band agreement after the changes (400px sampling)

| band | avg mean pixel delta |
|---|---|
| hero 0–1400 | 14.4 |
| hero cards 1400–4800 | 17.9 |
| quote 4800–8800 | 15.9 |
| partners 8800–13500 | **13.2** |
| foundation 13500–15000 | 20.5 |
| play/footer 15000–16200 | **40.1** |

## 7. Still open (the play/footer stack)

Numbers to implement against:

- source foundation strip pins at **y=0 from scrollY 7700** (snap -15.30 over one 100px step);
  clone pins at y=257.9 from 13900. Foundation heading: source y=96 pinned 8900..14400;
  clone y=106.5 pinned from 13900.
- source play first card snaps to **y=0 at scrollY 14400** (-15.05 over one 100px step) and stays;
  clone never pins (slope -1.00 to the end).
- conclusion: the source pins the foundation *under* the partners section (8874..15354) and pins
  the play section under the footer. The clone scrolls both normally and relies on the rising
  clip + `--foot-dark`. Section offsets already match, so aligning the pin stack is what should
  collapse the 15000–16200 band (40.1) toward the ~13 seen elsewhere.

## 8. Mobile map correction (390x844)

The earlier claim that the mobile document is 6922px came from a bad measurement. The
source's own mobile DOM dump records `docH = 10883` at all 12 sample positions. Corrected
map (sums to 10883): hero 0-2100, quote 2100-6500, partners 6500-8180, foundation
8180-9400, play 9400-10039, footer 10039-10883. The clone now measures 10882 with section
heights [2100, 4400, 1680, 1220, 639, 844] — verified by `final-geo.mjs` (48/48 assertions).
