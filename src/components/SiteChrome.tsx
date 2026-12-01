'use client';

import { useEffect, useState } from 'react';
import { HamburgerIcon, SoundBars } from './icons';
import { MenuOverlay } from './MenuOverlay';
import { BrandLockup } from './BrandLockup';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { useLenis } from '@/hooks/useLenis';
import { play, setSoundEnabled } from '@/lib/sfx';
import { siteName } from '@/lib/content';

type Tone = 'light' | 'dark';

export function SiteChrome() {
  const [tone, setTone] = useState<Tone>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sound, setSound] = useState(false);

  useLenis();

  useEffect(() => () => setSoundEnabled(false), []);

  useScrollFrame(({ scrollY, vh }) => {
    /* Source is dark-on-light only over the opening hero; every pinned/light section after
     * the wipe keeps the bone logo (measured bone at y14000/15600/footer even over sand). */
    let next: Tone = 'dark';

    const pick = (selector: string, t: Tone) => {
      const el = document.querySelector(selector);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      if (r.top <= vh * 0.5 && r.bottom >= vh * 0.5) {
        next = t;
        return true;
      }
      return false;
    };

    const stage = document.querySelector('.hero-stage');
    if (stage) {
      const r = stage.getBoundingClientRect();
      if (r.top <= 0 && r.bottom >= vh) {
        const progress = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
        next = progress > 0.14 ? 'dark' : 'light';
      }
    }

    if (pick('.quote-section', 'dark')) next = 'dark';
    if (pick('.partners-section', 'dark')) next = 'dark';
    pick('.foundation', 'light');
    pick('.play', 'light');
    if (pick('.site-footer', 'dark')) next = 'dark';

    const footer = document.querySelector('.site-footer');
    if (footer?.parentElement?.hasAttribute('data-footer-dark')) next = 'dark';
    const navLogo = document.querySelector<HTMLElement>('.site-nav > a');
    if (navLogo && footer) {
      const hidden = window.innerWidth > 767 && footer.getBoundingClientRect().top < vh * 0.5;
      navLogo.style.opacity = hidden ? '0' : '1';
      navLogo.style.pointerEvents = hidden ? 'none' : '';
    }

    const value = next === 'dark' ? '#f6f3ef' : '#171220';
    const halo = next === 'dark' ? 'drop-shadow(0 1px 5px rgba(11,10,15,0.55))' : 'none';
    document.documentElement.style.setProperty('--logo-color', value);
    document.documentElement.style.setProperty('--hamburger-halo', halo);
    setTone((prev) => (prev === next ? prev : next));
    void scrollY;
  });

  return (
    <>
      <header className="site-nav">
        <a href="/" className="brand-lockup brand-lockup--compact" aria-label={`${siteName} home`}>
          <BrandLockup />
        </a>
        <button
          type="button"
          className="nav-hamburger"
          data-state={menuOpen ? 'open' : 'closed'}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-haspopup="dialog"
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            setMenuOpen(true);
          }}
        >
          <HamburgerIcon />
        </button>
      </header>

      <button
        type="button"
        className="sound-toggle"
        data-tone={tone}
        aria-pressed={sound}
        aria-label={sound ? 'Turn sound off' : 'Turn sound on'}
        onClick={() => {
          const next = !sound;
          setSoundEnabled(next);
          if (next) play('toggle-on', 0.9);
          setSound(next);
        }}
        style={{ color: tone === 'dark' ? '#f4efe6' : '#171220' }}
      >
        <SoundBars />
      </button>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
