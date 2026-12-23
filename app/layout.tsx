import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://dustinniles.com'),
  title: 'Dustin Niles',
  description: 'Photographs, interests and links from Dustin Niles.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Dustin Niles',
    description: 'Photographs, interests and links from Dustin Niles.',
    url: '/',
    type: 'website',
    images: [{ url: '/images/headshot.jpg', width: 960, height: 960, alt: 'Dustin Niles' }],
  },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:bg-wall focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
