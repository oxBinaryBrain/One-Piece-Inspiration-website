'use client';

import { useEffect, useRef } from 'react';

type Frame = { scrollY: number; vh: number; vw: number; time: number };
type Subscriber = (frame: Frame) => void;

const subscribers = new Set<Subscriber>();
let raf = 0;
let running = false;

function loop(time: number) {
  if (!subscribers.size) {
    running = false;
    return;
  }
  if (!document.hidden) {
    const frame: Frame = {
      scrollY: window.scrollY,
      vh: window.innerHeight,
      vw: window.innerWidth / 100,
      time,
    };
    subscribers.forEach((fn) => fn(frame));
  }
  raf = requestAnimationFrame(loop);
}

function start() {
  if (running) return;
  running = true;
  raf = requestAnimationFrame(loop);
}

export function useScrollFrame(callback: Subscriber) {
  const ref = useRef(callback);
  ref.current = callback;

  useEffect(() => {
    const sub: Subscriber = (frame) => ref.current(frame);
    subscribers.add(sub);
    start();
    return () => {
      subscribers.delete(sub);
      if (!subscribers.size) {
        cancelAnimationFrame(raf);
        running = false;
      }
    };
  }, []);
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}
