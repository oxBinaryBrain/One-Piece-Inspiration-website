'use client';

import { useEffect, useRef, useState } from 'react';
import { BrandLockup } from './BrandLockup';

const INTRO_KEY = 'one-piece-intro-seen';

export function Preloader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const skipIntro = useRef<(() => void) | null>(null);
  const eligible = useRef<boolean | null>(null);
  const [pct, setPct] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const site = document.getElementById('site-content');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';
    if (eligible.current === null) {
      eligible.current = forceIntro || !reducedMotion.matches;
      if (eligible.current) {
        try {
          eligible.current = forceIntro || sessionStorage.getItem(INTRO_KEY) !== '1';
          if (eligible.current) sessionStorage.setItem(INTRO_KEY, '1');
        } catch {
          // The intro remains skippable when browser storage is unavailable.
        }
      }
    }
    if (!video || !eligible.current) {
      setHidden(true);
      return;
    }

    let finished = false;
    let timer = 0;
    if (site) site.inert = true;

    const release = () => {
      const restoreFocus = document.activeElement === skipRef.current;
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (site) site.inert = false;
      setHidden(true);
      if (restoreFocus) {
        document.getElementById('hero-title')?.focus({ preventScroll: true });
      }
    };

    const finish = (immediate: boolean) => {
      clearTimeout(timer);
      if (!finished) {
        finished = true;
        if (!immediate) {
          setDone(true);
          timer = window.setTimeout(release, 1000);
          return;
        }
      }
      if (immediate) release();
    };

    const cancel = () => finish(true);
    const complete = () => finish(false);
    const onPlaying = () => {
      if (finished) return;
      setPlaying(true);
      clearTimeout(timer);
      const limit = Number.isFinite(video.duration) ? video.duration * 1000 + 2000 : 7500;
      timer = window.setTimeout(cancel, limit);
    };
    const onProgress = () => {
      if (video.duration > 0 && Number.isFinite(video.duration)) {
        setPct(Math.floor(100 * video.currentTime / video.duration));
      }
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) cancel();
    };

    skipIntro.current = cancel;
    setCanSkip(true);
    video.addEventListener('playing', onPlaying, { once: true });
    video.addEventListener('timeupdate', onProgress);
    video.addEventListener('ended', complete);
    video.addEventListener('error', cancel);
    reducedMotion.addEventListener('change', onMotionChange);
    timer = window.setTimeout(cancel, 2500);
    video.src = '/video/intro.mp4';
    void video.play().catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === 'AbortError')) cancel();
    });

    return () => {
      clearTimeout(timer);
      skipIntro.current = null;
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('timeupdate', onProgress);
      video.removeEventListener('ended', complete);
      video.removeEventListener('error', cancel);
      reducedMotion.removeEventListener('change', onMotionChange);
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (site) site.inert = false;
    };
  }, []);

  if (hidden) return null;

  return (
    <div className="loader" data-playing={playing} data-done={done} data-lenis-prevent>
      <video ref={videoRef} className="loader__video" preload="none" muted playsInline width={3840} height={2160} aria-hidden="true" />
      <div className="loader__panel">
        <div className="loader__brand brand-lockup brand-lockup--compact">
          <BrandLockup />
        </div>
        <span className="loader__pct" aria-hidden="true">{pct}%</span>
      </div>
      <button ref={skipRef} type="button" className="loader__skip" disabled={!canSkip} onClick={() => skipIntro.current?.()}>
        Skip Intro
      </button>
    </div>
  );
}
