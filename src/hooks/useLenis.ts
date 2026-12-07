'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function scrollToTop() {
  lenis?.scrollTo(0, { immediate: true });
}

export function scrollToPosition(top: number) {
  if (lenis) lenis.scrollTo(top);
  else window.scrollTo({ top, behavior: 'instant' });
}

export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const instance = new Lenis({
      /* lerp (not duration) gives the weighted, inertial glide Locomotive is known for:
         each frame closes 8% of the remaining distance instead of following a fixed curve */
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenis = instance;
    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, [enabled]);
}

export function stopScroll(stop: boolean) {
  if (!lenis) return;
  if (stop) lenis.stop();
  else lenis.start();
}
