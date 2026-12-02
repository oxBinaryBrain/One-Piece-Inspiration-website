'use client';

import { useEffect, useRef, useState } from 'react';
import { heroWordmark, moments, momentsTitle, type Moment } from '@/lib/content';
import { useScrollFrame, clamp, mix, smoothstep } from '@/hooks/useScrollFrame';
import { stopScroll } from '@/hooks/useLenis';
import { HalftoneNumber } from './HalftoneNumber';
import { play, setMusicPaused } from '@/lib/sfx';
import './mobile-moments.css';
import './hero-reference.css';

/* Card fan values read from the source (rotateY, rotateZ, scale, translateZ, float delay/duration) */
const CARD_3D = [
  { ry: -11.2, rz: -0.9, s: 0.984, tz: 15, delay: 0, dur: 6.4 },
  { ry: 2.08, rz: -1.93, s: 1.032, tz: 31.3, delay: -1.27, dur: 7.5 },
  { ry: 23.04, rz: 3.19, s: 0.968, tz: 9.5, delay: -2.4, dur: 7.1 },
  { ry: 8.4, rz: -2.6, s: 1.014, tz: 22.6, delay: -0.8, dur: 6.8 },
  { ry: -6.1, rz: 2.1, s: 0.992, tz: 12.4, delay: -1.9, dur: 7.3 },
];
/* column vertical offsets, in min(pane/100, vu*0.625) units */
const CARD_OFFSET = [-10, 12, -15, 8, -5];

const COLUMNS = 99;

const YARD_NUMBERS: Array<{ text: string; col: number }> = [
  { text: '10', col: 9 },
  { text: '20', col: 19 },
  { text: '30', col: 29 },
  { text: '40', col: 39 },
  { text: '50', col: 49 },
  { text: '40', col: 59 },
  { text: '30', col: 69 },
  { text: '20', col: 79 },
  { text: '10', col: 89 },
];

function MomentArtwork({ moment, eager = false }: { moment: Moment; eager?: boolean }) {
  return (
    <span className="moment-artwork">
      <img src={moment.frame} alt="" draggable={false} loading={eager ? 'eager' : 'lazy'} />
      <img
        className="moment-artwork__scene"
        src={moment.image}
        loading={eager ? 'eager' : 'lazy'}
        alt=""
        draggable={false}
        style={{ clipPath: `polygon(${moment.opening})`, objectPosition: moment.imagePosition }}
      />
    </span>
  );
}

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reflectionRef = useRef<HTMLVideoElement>(null);
  const yardRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const rookieRef = useRef<HTMLButtonElement>(null);
  const firstFaceRef = useRef<HTMLDivElement>(null);
  const halftoneRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeMoment, setActiveMoment] = useState<Moment | null>(null);
  const [showMomentArt, setShowMomentArt] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mobileMoment, setMobileMoment] = useState(0);
  const mobileRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = headlineRef.current;
    if (!wrap) return;
    const heading = wrap.querySelector<HTMLHeadingElement>('h2');
    if (!heading) return;

    const measure = () => {
      heading.style.setProperty('--headline-fit', '1');
      const range = document.createRange();
      range.selectNodeContents(heading);
      const natural = range.getBoundingClientRect().width;
      const available = window.innerWidth - 2 * Math.max(16, window.innerWidth * 0.03);
      const fit = natural > 0 ? Math.min(1, available / natural) : 1;
      heading.style.setProperty('--headline-fit', fit.toFixed(5));
    };

    measure();
    void document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useScrollFrame(({ vh }) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.bottom < -vh || rect.top > vh) return;

    const y = clamp(-rect.top, 0, rect.height);
    if (!showMomentArt && y > vh * 0.2) setShowMomentArt(true);
    /* source: --wipe runs 0 -> 1 over the first 2045px of the pinned stage. On mobile the
     * sheet is already fully peeled by scrollY ~900 (mobile-orig-01 shows only a 60px strip
     * of paper left) and the edge is horizontal, so the ramp is shorter and the tilt is off. */
    const narrowWipe = window.innerWidth <= 767;
    const wipe = narrowWipe ? clamp(y / 900) : clamp(y / 2047);
    const p = clamp(-rect.top / (rect.height - vh));
    progressRef.current = p;

    const pickup = window.innerWidth >= 1024 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const flight = clamp((wipe - 0.045) / (0.6 - 0.045));
    const railBlend = pickup ? smoothstep(0.94, 1, flight) : 1;

    stage.style.setProperty('--wipe', wipe.toFixed(5));
    stage.style.setProperty('--wipe-angle', narrowWipe ? '0deg' : `${(-wipe * 21).toFixed(3)}deg`);
    stage.toggleAttribute('data-rookie-in-flight', pickup && flight < 1);

    if (yardRef.current) {
      yardRef.current.style.transform = `translate3d(${-0.35 * y}px, 0, 0)`;
    }
    if (cardsRef.current) {
      /* Desktop rail runs -0.7778 px/px from x=innerWidth. Measured on the source at
       * 390x844: first card x 331 -> 199 -> -6 -> -129 over scrollY 0/913/1825/2738,
       * i.e. start = innerWidth - 59 and a much slower ~-0.17 px/px. */
      const mobileRail = window.innerWidth <= 767;
      cardsRef.current.style.transform = mobileRail
        ? `translate3d(${window.innerWidth - 59 - 0.17 * y}px, 0, 0)`
        : `translate3d(${window.innerWidth - 0.7778 * y}px, 0, 0)`;
      /* source fades each card in as it enters from the right (op 0.28 @ x1311, 0.87 @ x842, 1 @ x384) */
      const viewportScale = window.innerWidth / 1440;
      for (const col of cardsRef.current.children) {
        const column = col as HTMLElement;
        const bounds = column.getBoundingClientRect();
        const opacity = clamp((1460 - bounds.left / viewportScale) / 560);
        const first = column === cardsRef.current.firstElementChild;
        column.style.opacity = (first ? opacity * railBlend : opacity).toFixed(3);
        if (first) column.style.visibility = railBlend > 0 ? '' : 'hidden';
        if (!mobileRail) {
          const offset = (bounds.left + bounds.width / 2 - window.innerWidth / 2) / window.innerWidth;
          const emphasis = 1 - clamp(Math.abs(offset) / 0.35);
          const card = column.querySelector<HTMLElement>('.moment-card');
          card?.style.setProperty('--ry', `${clamp(-offset * 50, -25, 25).toFixed(2)}deg`);
          card?.style.setProperty('--bump', (1 + emphasis * 0.11).toFixed(3));
          card?.style.setProperty('--tz', `${(8 + emphasis * 70).toFixed(1)}px`);
        }
      }
    }

    const rookie = rookieRef.current;
    const target = firstFaceRef.current;
    if (rookie) {
      const opacity = pickup ? 1 - railBlend : clamp(1 - wipe * 50);
      rookie.style.opacity = String(opacity);
      rookie.style.visibility = opacity > 0 ? '' : 'hidden';
      if (pickup && flight > 0 && flight < 1 && target && rookie.offsetParent) {
        // The rail is already moving, so aim at its current first card in pane coordinates.
        const pane = rookie.offsetParent.getBoundingClientRect();
        const end = target.getBoundingClientRect();
        const width = rookie.offsetWidth;
        const height = rookie.offsetHeight;
        const progress = smoothstep(0, 1, flight);
        const lift = Math.sin(Math.PI * progress);
        const dx = end.left + end.width / 2 - pane.left - rookie.offsetLeft - width / 2;
        const dy = end.top + end.height / 2 - pane.top - rookie.offsetTop - height / 2;
        rookie.style.transform =
          `translate3d(${dx * progress}px, ${dy * progress - vh * 0.12 * lift}px, 0) ` +
          `rotate(${-16 * lift}deg) scale(${mix(1, end.width / width, progress)}, ${mix(1, end.height / height, progress)})`;
      } else {
        rookie.style.transform = '';
      }
    }

    if (halftoneRef.current) {
      halftoneRef.current.style.opacity = String(smoothstep(0.6, 0.64, p));
    }
    if (headlineRef.current) {
      headlineRef.current.style.opacity = String(1 - smoothstep(0.72, 0.82, p));
    }
  });

  useEffect(() => {
    const video = reflectionRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const syncPlayback = () => {
      if (!visible || reducedMotion.matches) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = '/one-piece/hero/lens-reflection.mp4';
      void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      video.pause();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activeMoment || !dialog) return;
    dialog.showModal();
    closeRef.current?.focus();
    stopScroll(true);
    setMusicPaused(true);
    return () => {
      if (dialog.open) dialog.close();
      stopScroll(false);
      setMusicPaused(false);
    };
  }, [activeMoment]);

  const openMoment = (moment: Moment, trigger: HTMLButtonElement) => {
    trigger.focus({ preventScroll: true });
    play('card-in', 0.9);
    setActiveMoment(moment);
  };

  const closeMoment = () => {
    dialogRef.current?.close();
  };

  return (
    <div className="hero-stage" ref={stageRef}>
      <div className="hero-pin">
        <div className="hero-window">
          <div className="hero-window__content">
            <section className="hero-inner">
              <div className="hero-window__base" aria-hidden="true" />
              <div className="hero-window__pebble" aria-hidden="true" />
              <div className="hero-window__light" aria-hidden="true" />
              <div className="hero-watermark" aria-hidden="true">18</div>

              <div className="bg-layers__marquees" aria-hidden="true">
                <div className="bg-layers__marquee">
                  <div className="bg-layers__track">
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className="bg-layers__word">ONE</span>
                    ))}
                  </div>
                </div>
                <div className="bg-layers__marquee">
                  <div className="bg-layers__track bg-layers__track--reverse">
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className="bg-layers__word">PIECE</span>
                    ))}
                  </div>
                </div>
              </div>

              <h1 id="hero-title" className="hero-brand-wordmark" tabIndex={-1}>{heroWordmark}</h1>

              <div className="hero-portrait-wrap">
                <div className="hero-portrait-frame">
                  <img
                    className="hero-portrait"
                    src="/one-piece/hero/luffy-elbaf.webp"
                    alt="Monkey D. Luffy in his Elbaf helmet, red cape, and amber sunglasses"
                    width={1225}
                    height={882}
                    draggable={false}
                  />
                  <video
                    className="hero-lens-reflection"
                    ref={reflectionRef}
                    aria-hidden="true"
                    width={2560}
                    height={1440}
                    preload="none"
                    loop
                    muted
                    playsInline
                    onPlaying={(event) => { event.currentTarget.dataset.playing = 'true'; }}
                  />
                </div>
              </div>

              <div className="hero-scrollhint">
                <svg width="14" height="22" viewBox="0 0 14 22" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M7 1v18" />
                  <path d="M1.5 13.5 7 19l5.5-5.5" />
                </svg>
              </div>
            </section>
          </div>
        </div>

        <div className="hero-moments">
          <div className="hero-backdrop">
            <div className="hero-headline" ref={headlineRef}>
              <h2 className="display">{momentsTitle}</h2>
            </div>
            <div className="hero-grass" aria-hidden="true" />
            <div className="hero-light" aria-hidden="true" />
          </div>

          <div className="hero-yardlines" ref={yardRef} aria-hidden="true">
            {Array.from({ length: COLUMNS }).map((_, i) => {
              const isSolid = i % 5 === 4;
              const number = YARD_NUMBERS.find((n) => n.col === i);
              return (
                <div key={i} className={isSolid ? 'yard-col yard-col--solid' : 'yard-col'}>
                  {!isSolid && (
                    <>
                      <span className="yard-tick" />
                      <span className="yard-tick" />
                      <span className="yard-tick" />
                    </>
                  )}
                  {number && <span className="yard-num">{number.text}</span>}
                </div>
              );
            })}
          </div>

          <div className="hero-halftone" ref={halftoneRef} aria-hidden="true">
            <HalftoneNumber progressRef={progressRef} />
          </div>

          <div className="hero-cards" ref={cardsRef}>
            {moments.map((moment, i) => {
              const fan = CARD_3D[i];
              return (
                <div
                  className="moment-col"
                  key={moment.id}
                  style={{ transform: `translateY(calc(${CARD_OFFSET[i]} * min(100vh / 100, var(--vu) * 0.625)))` }}
                >
                  <button
                    type="button"
                    className="moment-card"
                    aria-label={`Play ${moment.label}`}
                    style={{
                      aspectRatio: moment.aspect,
                      animationDelay: `${fan.delay}s`,
                      animationDuration: `${fan.dur}s`,
                      ['--ry' as string]: `${fan.ry}deg`,
                      ['--rz' as string]: `${fan.rz}deg`,
                      ['--cs' as string]: fan.s,
                      ['--tz' as string]: `${fan.tz}px`,
                    }}
                    onClick={(event) => openMoment(moment, event.currentTarget)}
                  >
                    <div className="moment-card__face" ref={i === 0 ? firstFaceRef : undefined}>
                      {showMomentArt && <MomentArtwork moment={moment} />}
                    </div>
                  </button>
                  <div className="moment-label">
                    <h3>{moment.label}</h3>
                    <p>{moment.stat}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <button
          type="button"
          className="hero-mini-card"
          ref={rookieRef}
          aria-label={`Play ${moments[0].label}`}
          onClick={(event) => openMoment(moments[0], event.currentTarget)}
        >
          <MomentArtwork moment={moments[0]} eager />
        </button>
      </div>

      <section className="mobile-moments" aria-label={momentsTitle}>
        <h2 className="display">{momentsTitle}</h2>
        <div
          className="mobile-moments__rail"
          ref={mobileRailRef}
          onScroll={(event) => {
            const rail = event.currentTarget;
            const item = rail.firstElementChild as HTMLElement | null;
            if (item) setMobileMoment(Math.min(moments.length - 1, Math.round(rail.scrollLeft / (item.offsetWidth + 14))));
          }}
        >
          {moments.map((moment, i) => (
            <button
              type="button"
              className="mobile-moments__item"
              key={moment.id}
              data-active={i === mobileMoment}
              aria-label={`Play ${moment.label}`}
              onClick={(event) => openMoment(moment, event.currentTarget)}
            >
              <span className="mobile-moments__image" style={{ aspectRatio: moment.aspect }}>
                {showMomentArt && <MomentArtwork moment={moment} />}
                <span className="mobile-moments__play" aria-hidden="true">▶</span>
              </span>
              <span className="mobile-moments__label">{moment.label}</span>
              <span className="mobile-moments__stat">{moment.stat}</span>
            </button>
          ))}
        </div>
        <div className="mobile-moments__dots" role="group" aria-label={`${momentsTitle} navigation`}>
          {moments.map((moment, i) => (
            <button
              key={moment.id}
              type="button"
              aria-label={`Show item ${i + 1} of ${moments.length}`}
              aria-current={i === mobileMoment ? 'true' : undefined}
              onClick={() => {
                const rail = mobileRailRef.current;
                const item = rail?.children[i] as HTMLElement | undefined;
                if (rail && item) rail.scrollTo({ left: item.offsetLeft - 24, behavior: 'smooth' });
              }}
            ><span /></button>
          ))}
        </div>
      </section>

      {activeMoment && (
        <dialog
          ref={dialogRef}
          className="video-lightbox"
          aria-label={activeMoment.label}
          data-lenis-prevent
          onClose={() => setActiveMoment(null)}
        >
          <div className="video-lightbox__frame">
            <button
              ref={closeRef}
              type="button"
              className="video-lightbox__close"
              aria-label="Close video"
              onClick={closeMoment}
            >
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M2 2l10 10M12 2 2 12" />
              </svg>
            </button>
            <video src={activeMoment.video} autoPlay loop playsInline controls width={2560} height={1440} />
          </div>
        </dialog>
      )}
    </div>
  );
}
