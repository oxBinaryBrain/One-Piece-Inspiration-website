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
