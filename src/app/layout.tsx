import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'KodeKarma: Become an AI-era software engineer (preview)',
  description:
    'Design preview of the new KodeKarma homepage: AI courses and live sessions for engineers.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon-32x32.png` },
  // A preview build: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05060F',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
