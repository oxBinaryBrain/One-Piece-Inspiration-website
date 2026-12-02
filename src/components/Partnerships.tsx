'use client';

import { useRef, useState } from 'react';
import { partners, partnerAnimeArt, sectionTitles } from '@/lib/content';
import { useScrollFrame, clamp } from '@/hooks/useScrollFrame';
import { useInView } from '@/hooks/useInView';
import { scrollToPosition } from '@/hooks/useLenis';

const SECTION_TITLE = sectionTitles.partnerships;

const slideDistance = (height: number, viewport: number) =>
  Math.max(1, height - viewport) / (partners.length + 1);
const SCENE_ART: ({ src: string; alt?: string } | null)[] = [
  partnerAnimeArt.kizaru,
  null,
  partnerAnimeArt.luffy,
  partnerAnimeArt.cereal,
  partnerAnimeArt.zoro,
  partnerAnimeArt.uta,
];

export function Partnerships() {
  const sectionRef = useRef<HTMLElement>(null);
  const { ref: artRef, inView: showArtwork } = useInView<HTMLDivElement>(0, '800px 0px');
  const wordRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const enteredRef = useRef(false);
  const [active, setActive] = useState(0);
  const [mobileActive, setMobileActive] = useState(0);
  const [entered, setEntered] = useState(false);

  useScrollFrame(({ vh }) => {
    const section = sectionRef.current;
    if (!section || window.innerWidth <= 767) return;
    const rect = section.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) return;

    const next = clamp(Math.floor(-rect.top / slideDistance(rect.height, vh)), 0, partners.length - 1);
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }

    const nowEntered = rect.top < 30;
    if (nowEntered !== enteredRef.current) {
      enteredRef.current = nowEntered;
      setEntered(nowEntered);
    }
    /* desktop: the giant word rides 1:1 with scroll until it pins, then shrinks near the tail */
    if (wordRef.current) {
      const shift = clamp(rect.top + vh * 0.09375, 0, vh * 0.09375);
      const scale = clamp(1 + 0.000125 * (rect.top + 4626), 0.92, 1);
      wordRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }
  });

  const selectDesktop = (index: number) => {
    if (index === activeRef.current || !sectionRef.current) return;
    const { top, height } = sectionRef.current.getBoundingClientRect();
    scrollToPosition(window.scrollY + top + (index + 0.5) * slideDistance(height, window.innerHeight));
  };

  const selectMobile = (index: number) => {
    const track = mobileTrackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (slide) track?.scrollTo({ left: slide.offsetLeft });
  };

  return (
    <section className="partners-section" ref={sectionRef} data-theme="tone-dark">
      <h2 className="sr-only">{SECTION_TITLE}</h2>
      <div className="partners-pin" ref={artRef}>
        <div className="partners-pin__texture" />
        <div className="partners-word" ref={wordRef} aria-hidden="true">
          <span>{SECTION_TITLE}</span>
        </div>

        {partners.map((item, i) => (
          <div
            key={item.name}
            className="partners-scene"
            data-active={i === active}
            data-entered={entered ? 'true' : 'false'}
            aria-hidden={i !== active}
          >
            {showArtwork && (i === 1 ? (
              <div className="partners-scene__pair">
                <img {...partnerAnimeArt.sanji} draggable={false} decoding="async" />
                <img {...partnerAnimeArt.shanks} draggable={false} decoding="async" />
              </div>
            ) : (
              <img
                className={`partners-scene__art partners-scene__art--${i}`}
                src={SCENE_ART[i]?.src}
                alt={SCENE_ART[i]?.alt ?? item.name}
                draggable={false}
                decoding="async"
              />
            ))}
          </div>
        ))}

        <div className="partners-meta">
          <nav aria-label={SECTION_TITLE} className="partner-dots">
            {partners.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className="partner-dot"
                data-active={i === active}
                aria-label={`Show ${item.name}`}
                aria-current={i === active}
                onClick={() => selectDesktop(i)}
              />
            ))}
          </nav>
          <div className="partners-meta__text" key={active}>
            <h3>{partners[active].name}</h3>
          </div>
        </div>
      </div>

      {/* mobile: 2-photo slides in a horizontal track, meta card and dots (source 390x844) */}
      <div className="partners-mobile" role="region" aria-label={SECTION_TITLE} aria-roledescription="carousel">
        <div
          className="partners-mobile__track"
          ref={mobileTrackRef}
          tabIndex={0}
          aria-label={`${SECTION_TITLE} slides`}
          onScroll={(event) => {
            const { scrollLeft, clientWidth } = event.currentTarget;
            if (clientWidth) setMobileActive(clamp(Math.round(scrollLeft / clientWidth), 0, partners.length - 1));
          }}
        >
          {partners.map((item, i) => (
            <div
              className="partners-mobile__slide"
              key={item.name}
              role="group"
              aria-roledescription="slide"
              aria-label={`${item.name}, ${i + 1} of ${partners.length}`}
              data-active={i === mobileActive}
            >
              {showArtwork && item.mobile.map((art) => (
                <img
                  key={art.src}
                  className="partners-mobile__art"
                  src={art.src}
                  alt={art.alt ?? item.name}
                  draggable={false}
                  style={{
                    left: `${(art.x / 3.9).toFixed(2)}vw`,
                    top: `${((art.y / 805) * 100).toFixed(3)}%`,
                    width: `${(art.w / 3.9).toFixed(2)}vw`,
                    transform: `rotate(${art.rot}deg)`,
                  }}
                />
              ))}
              <div className="partners-mobile__panel">
                <h3>{item.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <nav aria-label={SECTION_TITLE} className="partner-dots partner-dots--mobile">
          {partners.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className="partner-dot"
              data-active={i === mobileActive}
              aria-current={i === mobileActive}
              aria-label={`Show ${item.name}`}
              onClick={() => selectMobile(i)}
            />
          ))}
        </nav>
      </div>
    </section>
  );
}
