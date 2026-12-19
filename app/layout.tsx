import type { Metadata, Viewport } from 'next';
import { Chakra_Petch, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { site } from '@/content/site';
import './globals.css';

const heading = Chakra_Petch({ subsets: ['latin'], weight: '700', variable: '--font-chakra' });
const body = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin),
  title: `${site.title} | ${site.name}`,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: { title: site.title, description: site.description, siteName: site.name, locale: 'en_IN', type: 'website', url: site.url },
  // The test preview must stay out of search results.
  robots: process.env.PREVIEW_BASE_PATH ? { index: false, follow: false } : undefined,
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0F100E' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
