import type { Metadata } from 'next';
import { Inter_Tight, Space_Mono } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import './globals.css';
import { siteDescription, siteName, siteTitle, siteUrl } from './site';

const sans = Inter_Tight({ variable: '--font-sans', subsets: ['latin'], weight: ['400', '500', '600', '800'] });
const mono = Space_Mono({ variable: '--font-mono', subsets: ['latin'], weight: ['400', '700'] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  keywords: ['Ifeoluwa Dorcas Oluwafemi', 'Ifeoluwa Oluwafemi', 'backend engineer', 'AI engineer', 'full stack engineer',
    'TypeScript', 'Node.js', 'NestJS', 'Laravel', 'PHP', 'Python', 'Java', 'PostgreSQL', 'payments', 'remote', 'Lagos', 'Nigeria'],
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', url: '/', siteName, title: siteTitle, description: siteDescription, locale: 'en_GB',
    firstName: 'Ifeoluwa', lastName: 'Oluwafemi', gender: 'female' },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  category: 'technology',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
