'use client';

import { useEffect, useRef } from 'react';
import { useScrollFrame, clamp, smoothstep } from '@/hooks/useScrollFrame';
import { quote } from '@/lib/content';

/* cards rest at source rects (504,184,409) (539,190,392) (520,189,392); flight windows measured at 1440x900 */
/* Source rest points at 1440x900: card1 lands ~6900, card2 ~7350, card3 ~7800;
 * rest boxes measured at (517,197) (551,202) (533,203). */
const CARD_REST = [
  { x: 1.5, y: 12, rot: -8, w: 409, ar: '383 / 506', start: -200, dur: 350 },
  { x: 27, y: 11, rot: 6, w: 392, ar: '367 / 495', start: 300, dur: 300 },
  { x: 9, y: 12.5, rot: -4, w: 392, ar: '367 / 495', start: 600, dur: 450 },
];
const PHOTOS: Array<{ src: string; alt: string; position?: string }> = [
  { src: '/one-piece/luffy.jpg', alt: 'Monkey D. Luffy' },
  { src: '/one-piece/zoro.jpg', alt: 'Roronoa Zoro' },
  { src: '/one-piece/sanji-quote.webp', alt: 'Sanji' },
];

export function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const washRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const fitRef = useRef({ line: 0, mega: 0 });

  useEffect(() => {
    const measure = () => {
      const section = sectionRef.current;
      if (!section) return;

      let line = 0;
      section.querySelectorAll<HTMLElement>('.quote-line').forEach((el) => {
        line = Math.max(line, el.offsetWidth);
      });

      let mega = 0;
      megaRef.current?.querySelectorAll<HTMLElement>('span').forEach((el) => {
        mega = Math.max(mega, el.offsetWidth);
      });

      fitRef.current = { line, mega };

      const vw = window.innerWidth;
      const available = vw - 2 * Math.max(16, vw * 0.03);
      if (megaRef.current) {
        megaRef.current.style.setProperty(
          '--mega-fit',
          String(mega > 0 ? Math.min(1, available / mega) : 1),
        );
      }
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useScrollFrame(({ vh, scrollY }) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const absTop = rect.top + scrollY;
    const travel = Math.max(1, rect.height - vh);
    const near = rect.top < vh * 2 && rect.bottom > -vh;
    const past = rect.bottom <= 0;
    /* overlay fades in just before the solid sweep begins (source: hidden at secTop 1650, visible by 1250).
     * Mobile thresholds are absolute distances to the section top, and the mobile section starts
     * at 2100 instead of 5800, so the desktop windows would open it while the hero is still on
     * screen (source shows the hero moment rail at scrollY 1825 with secTop 275). */
    const narrow = window.innerWidth <= 767;
    const enter = narrow ? clamp((400 - rect.top) / 300) : clamp((1450 - rect.top) / 200);
    const pastOp = clamp(1 + rect.bottom / vh, 0, 1);
    const op = Math.min(enter, pastOp);
    void past;
    /* source backdrop darkens behind the type: rendered corner (60,850) goes 35,25,53 at
     * scrollY 7000 -> 15,12,21 at 8100, while the type itself stays bright, so the dim is
     * painted on the section background only (never over children). */
    if (sectionRef.current) {
      const dim = clamp((scrollY - 6500) / 1500);
      sectionRef.current.style.backgroundImage =
        dim > 0.002
          ? `linear-gradient(rgba(11,10,15,${dim.toFixed(3)}), rgba(11,10,15,${dim.toFixed(3)}))`
          : 'none';
    }
    const mobileEntry = narrow
      ? 263 * (1 - smoothstep(0, 1, clamp((scrollY - (absTop - 248 * vh / 844)) / (300 * vh / 844)))) * vh / 844
      : 0;
    const ty = -clamp(scrollY - (absTop + travel), 0, vh) + mobileEntry;
    if (overlayRef.current) {
      overlayRef.current.style.visibility = near ? 'visible' : 'hidden';
      overlayRef.current.style.opacity = String(op);
      overlayRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
    }
    if (washRef.current) {
      washRef.current.style.opacity = String(
        narrow
          ? clamp((260 - rect.top) / 280) * op * clamp(rect.bottom / (vh * 0.6))
          : clamp((1900 - rect.top) / 300) * op * (1 - clamp(-rect.top / 300)),
      );
    }
    if (megaRef.current) {
      /* mobile: fade out with the section bottom so the dotted type never rides the rest of
       * the page (the old `enter` value stayed 1 forever after the quote scrolled past) */
      megaRef.current.style.opacity = String(
        narrow
          ? enter * clamp(rect.bottom / (vh * 0.8))
          : clamp((1950 - rect.top) / 300) * clamp((rect.top - 1100) / 350),
      );
    }
    /* Source parallax: the body travels 3183 -> 682.9 between scrollY 3800 and 5800 along an
     * ease-out (slope -2.40 decaying to -0.15), i.e. 2502px of travel over 2000px of scroll.
     * This runs before the near-gate because the ramp starts well before the section is near. */
    if (bodyRef.current) {
      const bp = clamp((scrollY - 3800) / 2000);
      bodyRef.current.style.transform = narrow ? 'translateX(-50%)' : `translate3d(-50%, ${(2502 * Math.pow(1 - bp, 1.85)).toFixed(1)}px, 0)`;
    }
    /* Heading bell + resting offset, and the body opacity, must be written even while the
     * section is still far below the viewport (the source's heading rests 48px low from
     * scrollY 0, and the body ramp starts at 3800) so they run before the near-gate. */
    const rise = 1 - smoothstep(0, 1, clamp((rect.top - 1330) / 320));
    const fall = smoothstep(0, 1, clamp((rect.top - 1050) / 280));
    const zoom = rise * fall;
    if (dotsRef.current) {
      const available = window.innerWidth - 2 * Math.max(16, window.innerWidth * 0.03);
      const fit = fitRef.current.line > 0 ? Math.min(1, available / fitRef.current.line) : 1;
      const scale = Math.min(1 + 0.665 * zoom, fit);
      dotsRef.current.style.transform =
        `translateY(${(48 * (1 - rise)).toFixed(1)}px) scale(${scale.toFixed(5)})`;
    }
    if (bodyRef.current) {
      bodyRef.current.style.opacity = String(narrow ? 0.85 * clamp((scrollY - absTop + 200) / 450) : 0.85);
    }
    if (!near) return;

    /* source: each line's diagonal clip sweeps fast (190px window, ~100px stagger) as secTop falls 1430 -> 1050 */
    lineRefs.current.forEach((el, i) => {
      if (!el) return;
      if (narrow) {
        const line = el.parentElement;
        if (line) line.style.opacity = String(clamp((scrollY - (absTop - 260 * vh / 844) - i * 50 * vh / 844) / (150 * vh / 844)));
        el.style.clipPath = 'none';
        return;
      }
      if (el.parentElement) el.parentElement.style.opacity = '';
      const raw = clamp((1430 - rect.top - i * 100) / 190);
      const t = smoothstep(0, 1, raw);
      if (t >= 0.999) {
        el.style.clipPath = 'none';
      } else {
        const x = t * 118;
        el.style.clipPath = `polygon(0px -15%, ${x}% -15%, ${x - 18}% 115%, 0px 115%)`;
      }
    });


    /* photos fly up over short staggered windows (source: starts -142/+230/+710 rel section, ~400px each) */
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const f = CARD_REST[i];
      const start = narrow ? [132, 512, 952][i] * vh / 844 : f.start;
      const duration = narrow ? [320, 300, 250][i] * vh / 844 : f.dur;
      const t = clamp((scrollY - (absTop + start)) / duration);
      const e = narrow ? smoothstep(0, 1, t) : 1 - Math.pow(1 - t, 3);
      const rotation = narrow ? [-4, 2, -1][i] : [-4, 2, -2][i];
      const x = narrow ? f.x - 8 : [-11.23, 14.98, -3.74][i] * window.innerWidth / 1440;
      const y = narrow ? f.y - 13 : 0;
      const distance = narrow ? 720 * vh / 844 : 930;
      el.style.transform = `translate3d(${x}px, ${y + (1 - e) * distance}px, 0) rotate(${rotation.toFixed(2)}deg)`;
      /* source cards stay opaque while rising; they start below the fold */
      el.style.opacity = '1';
    });
  });

  return (
    <section className="quote-section" ref={sectionRef} data-theme="tone-dark">
      <div className="quote-overlay" ref={overlayRef}>
        <div className="quote-overlay__wrap">
          <img src="/svg/quotes.svg" className="quote-mark" alt="" aria-hidden="true" />
          <div className="quote-heading-stack" ref={dotsRef}>
          <h2 className="display quote-heading" aria-label={quote.text}>
            {quote.lines.map((line, i) => (
              <span className="quote-line" key={line}>
                <span className="quote-line__dots" aria-hidden="true">
                  {line}
                </span>
                <span
                  className="quote-line__solid"
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>
          </div>
          <p className="quote-body" ref={bodyRef}>{quote.context}</p>
        </div>
      </div>

      <div className="quote-wash" ref={washRef} aria-hidden="true" />

      {/* giant halftone type that leads the solid reveal (source: ~313px dotted lines) */}
      <div className="quote-megadots" ref={megaRef} aria-hidden="true">
        {quote.lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>

      <div className="quote-sticky">
        <div className="quote-stack">
          {PHOTOS.map(({ src, alt, position }, i) => (
            <div
              className="quote-card"
              key={src}
              style={{ width: CARD_REST[i].w }}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
            >
              <div className="quote-card__inner" style={{ aspectRatio: CARD_REST[i].ar }}>
                <img src={src} alt={alt} style={position ? { objectPosition: position } : undefined} draggable={false} loading="lazy" decoding="async" />
              </div>
              <span className="quote-card__grain" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
