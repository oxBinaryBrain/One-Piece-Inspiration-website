'use client';

import { useEffect, useRef } from 'react';
import { navLinks, placeholderCopy, siteName } from '@/lib/content';
import { LogoMark } from './icons';
import { stopScroll } from '@/hooks/useLenis';
import { SocialLinks } from './SocialLinks';

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      stopScroll(true);
      closeRef.current?.focus();
    } else if (dialog.open) {
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800;
      const timer = window.setTimeout(() => {
        dialog.close();
        stopScroll(false);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id="site-menu"
      className="menu"
      data-open={open}
      aria-label="Main menu"
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      <div className="menu__grain" aria-hidden="true" />

      <a className="menu__logo" href="/" aria-label={`${siteName} home`} onClick={onClose}>
        <LogoMark className="nav-mark" />
      </a>

      <button ref={closeRef} type="button" className="menu__close" onClick={onClose} aria-label="Close menu">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      </button>

      <div className="menu__layout">
        <nav className="menu__nav" aria-label="Main">
          <div className="menu__row">
            {navLinks.slice(0, 4).map((link) => {
              const current = link.href === '/';
              return (
                <a key={link.label} href={link.href} onClick={onClose} aria-current={current ? 'page' : undefined}>
                  <span className="menu-link-lift">
                    <span className="menu-link-base">{link.label}</span>
                    {!current && (
                      <span className="menu-link-fill" aria-hidden="true">
                        {link.label}
                      </span>
                    )}
                  </span>
                </a>
              );
            })}
          </div>
          <div className="menu__row">
            {navLinks.slice(4).map((link) => (
              <a key={link.label} href={link.href} onClick={onClose}>
                <span className="menu-link-lift">
                  <span className="menu-link-base">{link.label}</span>
                  <span className="menu-link-fill" aria-hidden="true">
                    {link.label}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </nav>

        <SocialLinks className="menu__socials" />
      </div>

      <div className="menu__credits">
        <div className="menu__credits-left">
          <span>© {placeholderCopy}</span>
          <span>{placeholderCopy}</span>
        </div>
        <div className="menu__credits-center">
          <a href="/privacy" onClick={onClose}>Privacy</a>
          <a href="/terms" onClick={onClose}>Terms</a>
        </div>
        <div className="menu__credits-right">
          <span>{placeholderCopy}</span>
        </div>
      </div>
    </dialog>
  );
}
