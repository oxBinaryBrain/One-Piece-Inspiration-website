import type { SVGProps } from 'react';

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...props}>
      <use href="/svg/straw-hat-skull.svg#straw-hat-skull" />
    </svg>
  );
}

export function HamburgerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 30 13" fill="currentColor" aria-hidden="true" {...props}>
      <path className="hamburger-bar hamburger-bar--top" d="M8.541 0 L29.896 0 L27.010 4.040 L5.655 4.040 Z" />
      <path className="hamburger-bar hamburger-bar--bot" d="M2.886 8.888 L24.241 8.888 L21.355 12.928 L0 12.928 Z" />
    </svg>
  );
}

export function QuoteMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 116 42" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M0 42V23.6C0 17.2 1.6 11.9 4.8 7.6C8.1 3.2 12.7 0.7 18.6 0L21 8.4C17.3 9.3 14.5 11 12.6 13.5C10.8 15.9 9.9 18.6 9.9 21.5H20.4V42H0ZM64.6 42V23.6C64.6 17.2 66.2 11.9 69.4 7.6C72.7 3.2 77.3 0.7 83.2 0L85.6 8.4C81.9 9.3 79.1 11 77.2 13.5C75.4 15.9 74.5 18.6 74.5 21.5H85V42H64.6Z" />
    </svg>
  );
}

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 17 L17 7" />
      <path d="M8 7 H17 V16" />
    </svg>
  );
}

export function ArrowDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 4v15" />
      <path d="M5.5 12.5 12 19l6.5-6.5" />
    </svg>
  );
}

export function ChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth={1.6} />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={1.6} />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.5 3c.31 2.12 1.5 3.52 3.5 3.81v2.74c-1.2.1-2.41-.2-3.5-.83v5.9c0 3.4-2.62 5.89-5.9 5.4-2.6-.39-4.39-2.62-4.3-5.22.1-2.71 2.42-4.8 5.13-4.6.27.02.53.06.78.13v2.94a2.35 2.35 0 0 0-.93-.22 2.16 2.16 0 1 0 2.32 2.15V3h2.9Z" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.656l-5.214-6.817-5.966 6.817H1.683l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function TwitchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.3 3 3 6.2v12.3h4.2V21h2.4l2.3-2.5h3.5L21 13.9V3H4.3Zm14.8 10.3-2.4 2.4h-3.5l-2.3 2.3v-2.3H7.6V4.6h11.5v8.7ZM15.5 7.3h-1.6v4.8h1.6V7.3Zm-4.3 0H9.6v4.8h1.6V7.3Z" />
    </svg>
  );
}

export function SoundBars() {
  return (
    <>
      <span className="sound-bar" />
      <span className="sound-bar" />
      <span className="sound-bar" />
      <span className="sound-bar" />
    </>
  );
}
