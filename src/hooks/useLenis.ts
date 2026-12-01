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
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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
