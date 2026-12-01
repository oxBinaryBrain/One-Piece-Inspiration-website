import Link from 'next/link';

type PillProps = {
  children: React.ReactNode;
  href?: string;
  tone?: 'bone' | 'dark' | 'yellow';
  size?: 'md' | 'lg';
  className?: string;
  domeColor?: string;
};

export function Pill({ children, href = '#', tone = 'dark', size = 'md', className = '', domeColor }: PillProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={`pill pill--${tone} ${size === 'lg' ? 'pill--lg' : ''} ${className}`}
    >
      <span className="pill__dome" style={domeColor ? { background: domeColor } : undefined} aria-hidden="true" />
      <span className="pill__label">{children}</span>
    </Link>
  );
}
