'use client';

import { useEffect, useRef, useState } from 'react';
import { foundationTiles, sectionTitles } from '@/lib/content';
import { useInView } from '@/hooks/useInView';
import { Pill } from './Pill';

/* Source rise (1440x900): the cream sheet's top edge is a diagonal that starts at the
 * viewport bottom at scrollY 13524 and climbs at 1.395 px/px on the left and
 * 2.088 px/px on the right; the panel releases from its pin once the left edge
 * reaches the top (scrollY ~14170). */
const RISE_START = 13524;
const LEFT_RATE = 1.395;
const RIGHT_RATE = 2.088;

export function Foundation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      /* Mobile is not a pinned rise: the source stacks the sand sheet after the partners
       * carousel with a fixed diagonal top edge (~80px lower on the left). */
      if (window.innerWidth <= 767) {
        el.style.clipPath = 'polygon(0 80px, 100% 0, 100% 100%, 0 100%)';
        return;
      }
      const vh = window.innerHeight;
      const sy = window.scrollY;
      /* The source pins the foundation at the viewport top from y~13200 (measured
       * rect 0,0,1440,900 at 13200/13400/13600/13800). This element only reaches the
       * top at y~14012, so the sheet has to be revealed relative to the *viewport*:
       * subtract however far the element still sits below the top. Without this the
       * band appeared ~200px late and the partners section was still on screen at
       * y13600 while the source already showed the rising cream sheet. */
      const off = Math.max(0, el.getBoundingClientRect().top);
      // Source lets both edges overshoot above the viewport (negative px at y14000:
      // left -42, right -95), so the diagonal keeps its slope instead of flattening.
      const left = vh - LEFT_RATE * (sy - RISE_START) - off;
      const right = vh - RIGHT_RATE * (sy - RISE_START) - off;
      if (left >= vh && right >= vh) {
        el.style.clipPath = 'polygon(0 100.5%, 100% 100.5%, 100% 100%, 0 100%)';
      } else {
        el.style.clipPath = `polygon(0 ${left.toFixed(1)}px, 100% ${right.toFixed(1)}px, 100% 100%, 0 100%)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={`foundation ${inView ? 'is-inview' : ''}`} ref={sectionRef} data-theme="tone-light">
      <div className="foundation__pin-wrap" ref={ref}>
        <div className="foundation__texture" aria-hidden="true" />
        <h2 className="display">
          <span className="reveal-line">
            <span>{sectionTitles.foundation}</span>
          </span>
        </h2>

        <div
          className="foundation__strip"
          onScroll={(event) => {
            if (window.innerWidth > 767) return;
            const strip = event.currentTarget;
            const target = strip.scrollLeft + parseFloat(getComputedStyle(strip).paddingLeft);
            let closest = 0;
            let distance = Infinity;
            Array.from(strip.children).forEach((tile, index) => {
              const offset = Math.abs((tile as HTMLElement).offsetLeft - target);
              if (offset < distance) {
                closest = index;
                distance = offset;
              }
            });
            setActive(closest);
          }}
        >
          {foundationTiles.map((tile, i) => (
            <a
              key={tile.image}
              href="/foundation"
              className="foundation__tile"
              data-active={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={tile.alt}
            >
              <div className="foundation__tile__inner">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  width={864}
                  height={1080}
                  style={{ objectPosition: tile.imagePosition }}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="foundation__foot">
          <div className="foundation__foot__left">
            <h3>{foundationTiles[active].alt}</h3>
          </div>
          <Pill href="/foundation" tone="dark">
            View Crew
          </Pill>
        </div>
      </div>
    </section>
  );
}
