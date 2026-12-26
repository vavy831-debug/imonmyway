import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import site from '../content/site.json';
import '../styles/base.css';
import '../styles/fonts.css';
export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  icons: { icon: '/images/aegean.png' },
  verification: {google: site.verification},
  authors: [{name: site.author, url: site.baseUrl}],
};
export const viewport: Viewport = {width: 'device-width', initialScale: 1, viewportFit: 'cover'};
export default function RootLayout({children}: {children: ReactNode}) {
  return <html lang="ru"><body>{children}</body></html>;
}
