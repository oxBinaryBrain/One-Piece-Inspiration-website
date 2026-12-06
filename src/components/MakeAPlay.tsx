'use client';

import { useEffect, useRef } from 'react';
import { crewMembers, sectionTitles } from '@/lib/content';
import { ArrowUpRight } from './icons';

/* Measured from the source rail (1440x900, scroll 15400): 16 cards cycle through
 * 8 frame sizes and sit on a 370.56px pitch, i.e. frame width + 43px gap.
 * Sizes repeat with period 8; tangents are the per-card tilts in degrees. */
const PLAY_CARDS: ReadonlyArray<readonly [number, number, number]> = [
  [297, 396, -0.86],
  [365, 486, 3.2],
  [324, 432, -1.18],
  [378, 504, 1.44],
  [311, 414, -0.52],
  [324, 432, 4.04],
  [284, 378, -3.88],
  [338, 450, -3.8],
  [297, 396, -0.31],
  [365, 486, 4.16],
  [324, 432, 1.57],
  [378, 504, 0.78],
  [311, 414, 1.69],
  [324, 432, 1.2],
  [284, 378, -4.46],
  [338, 450, -3.19],
];

const PLAY_SPEED = 14;

export function MakeAPlay() {
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track) return;

    let offset = 0;
    let velocity = 0;
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let half = 0;
    let raf = 0;
    let paused = false;
    let visible = false;
    let lastApplied = Number.NaN;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const measure = () => {
      half = track.scrollWidth / 2;
      offset = 0;
      lastApplied = Number.NaN;
    };

    const apply = () => {
      if (half > 0) {
        while (offset <= -half) offset += half;
        while (offset > 0) offset -= half;
      }
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      lastApplied = offset;
    };

    let prev = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(64, now - prev) / 1000;
      prev = now;
      if (!dragging) {
        if (visible && !paused && !reducedMotion.matches) offset -= PLAY_SPEED * dt;
        offset += velocity;
        velocity *= 0.94;
        /* skip the style write entirely while offscreen or barely moving —
           writing transforms at 120fps for an invisible rail just burns frames */
        if (visible || Math.abs(offset - lastApplied) > 0.01) apply();
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || pointerId !== null) return;
      pointerId = e.pointerId;
      lastX = e.clientX;
      velocity = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - lastX;
      if (!dragging) {
        if (Math.abs(dx) < 5) return;
        dragging = true;
        rail.dataset.dragging = 'true';
        rail.setPointerCapture(e.pointerId);
      }
      lastX = e.clientX;
      velocity = dx * 0.35;
      offset += dx;
      apply();
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      dragging = false;
      rail.dataset.dragging = 'false';
    };
    const onEnter = () => {
      paused = true;
    };
    const onLeave = () => {
      paused = false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          paused = !entry.isIntersecting;
        }
      },
      { threshold: 0.05 },
    );

    measure();
    apply();
    raf = requestAnimationFrame(loop);
    observer.observe(rail);

    rail.addEventListener('pointerdown', onDown);
    rail.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    rail.addEventListener('pointerenter', onEnter);
    rail.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      rail.removeEventListener('pointerdown', onDown);
      rail.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      rail.removeEventListener('pointerenter', onEnter);
      rail.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <section className="play" data-theme="tone-light">
      <h2 className="display">{sectionTitles['off-field']}</h2>

      <div className="play__rail" ref={railRef} data-dragging="false">
        <div className="play__track" ref={trackRef}>
          {[0, 1].map((copy) => (
            <div className="play__group" key={copy} aria-hidden={copy === 1}>
              {crewMembers.map((item, i) => {
                const [w, h, tilt] = PLAY_CARDS[i % PLAY_CARDS.length];
                return (
                  <div className="play-card" key={item.image}>
                    <a href="/foundation" aria-label={item.name} tabIndex={copy === 1 ? -1 : undefined} draggable={false}>
                      <div
                        className="play-card__frame"
                        style={{
                          width: `min(${w}px, 64vw)`,
                          height: `min(${h}px, 84vw)`,
                          transform: `rotate(${tilt}deg)`,
                        }}
                      >
                        <div className="play-card__media">
                          <img src={item.name === 'Sanji' ? '/one-piece/sanji.jpg' : item.image} alt="" draggable={false} loading="lazy" decoding="async" style={{ objectPosition: item.name === 'Sanji' ? '70% 30%' : item.imagePosition }} />
                          <div className="play-card__cap">
                            <p>{item.name}</p>
                            <ArrowUpRight width={18} height={18} />
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
