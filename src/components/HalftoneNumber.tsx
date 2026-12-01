'use client';

import { useRef } from 'react';
import { useScrollFrame, clamp } from '@/hooks/useScrollFrame';

/**
 * Halftone number revealed as the section scrolls.
 * The dot grid is a radial-gradient clipped to the glyph shapes; the reveal is
 * a left-to-right inset clip driven by the pinned section progress.
 */
export function HalftoneNumber({ progressRef }: { progressRef: React.RefObject<number> }) {
  const clipRef = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const p = progressRef.current ?? 0;
    const el = clipRef.current;
    if (!el) return;
    /* wave: reveals left-to-right, then erases left-to-right (source: right-edge dots remain at p 0.75) */
    const reveal = clamp((p - 0.632) / 0.068);
    const erase = clamp((p - 0.7) / 0.06);
    el.style.clipPath = `inset(0 ${((1 - reveal) * 100).toFixed(1)}% 0 ${(erase * 100).toFixed(1)}%)`;
  });

  return (
    <div className="halftone-number" aria-hidden="true">
      <div className="halftone-number__clip" ref={clipRef}>
        <div className="halftone-number__text">56</div>
      </div>
    </div>
  );
}
