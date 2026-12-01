import type { Metadata, Viewport } from 'next';
import { placeholderCopy, siteName } from '@/lib/content';
import './globals.css';

export const metadata: Metadata = {
  title: siteName,
  description: placeholderCopy,
  icons: {
    icon: '/svg/straw-hat-skull.svg',
    apple: '/seo/straw-hat-apple.png',
  },
  openGraph: {
    title: siteName,
    description: placeholderCopy,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: siteName,
    description: placeholderCopy,
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0a0f',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
