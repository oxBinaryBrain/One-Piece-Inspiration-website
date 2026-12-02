'use client';

import { useEffect, useRef } from 'react';
import { footerNote, heroWordmark, navLinks, sectionTitles, siteName } from '@/lib/content';
import { Pill } from './Pill';
import { BrandLockup } from './BrandLockup';
import { Roll } from './Roll';

const FOOTER_HEADLINE = '"The One Piece is Real"';

export function SiteFooter() {
  const footRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const footer = footRef.current;
    const scene = footer?.parentElement;
    if (!footer || !scene) return;

    const mobile = window.matchMedia('(max-width: 767px)');
    let dark = false;

    const update = () => {
      const { top } = footer.getBoundingClientRect();
      // Leave the backdrop dark until the footer has moved back below the handoff.
      const threshold = mobile.matches ? (dark ? 0.75 : 0.70) : (dark ? 0.72 : 0.58);
      const next = top < window.innerHeight * threshold;
      if (next === dark) return;

      dark = next;
      scene.toggleAttribute('data-footer-dark', dark);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      scene.removeAttribute('data-footer-dark');
    };
  }, []);

  return (
    <>
    <div className="footer-page-fade" aria-hidden="true" />
    <footer className="site-footer is-inview" data-theme="tone-dark" ref={footRef}>
      <div className="footer-cutout" aria-hidden="true">
        <img src="/one-piece/footer/killer-footer.webp" alt="" width={1216} height={1600} loading="lazy" decoding="async" draggable={false} />
      </div>

      <aside className="footer-panel">
        <a className="footer-panel__logo-link brand-lockup brand-lockup--compact" href="/" aria-label={`${siteName} home`}>
          <BrandLockup />
        </a>
        <ul className="footer-panel__links">
          {navLinks.map((link) => {
            const current = link.href === '/';
            return (
              <li key={link.label}>
                <a href={link.href} aria-current={current ? 'page' : undefined}>
                  <span className="menu-link-lift">
                    <span className="menu-link-base">{link.label}</span>
                    {!current && (
                      <span className="menu-link-fill" aria-hidden="true">
                        {link.label}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="footer-panel__bottom">
          <a href="/journal" className="footer-brand brand-lockup" aria-label={sectionTitles.journal}>
            <BrandLockup />
          </a>
        </div>
      </aside>

      <div className="footer-main">
        <h2 className="display footer-headline" aria-label={FOOTER_HEADLINE}>
          <span className="reveal-line">
            <span><Roll>{FOOTER_HEADLINE}</Roll></span>
          </span>
        </h2>
        <div className="footer-cta">
          <Pill href="/on-field" tone="yellow" size="lg">
            View Moments
          </Pill>
        </div>
      </div>

      <div className="footer-legal">
        <div className="footer-legal__left">
          <span>© {new Date().getFullYear()} {siteName}</span>
          <span>{footerNote}</span>
        </div>
        <div className="footer-legal__center">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
        <div className="footer-legal__right">
          <span>{heroWordmark}</span>
        </div>
      </div>

    </footer>
    </>
  );
}

