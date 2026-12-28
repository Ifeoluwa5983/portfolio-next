import type { Metadata } from 'next';
import { Inter_Tight, Space_Mono } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import './globals.css';

const sans = Inter_Tight({ variable: '--font-sans', subsets: ['latin'], weight: ['400', '500', '600', '800'] });
const mono = Space_Mono({ variable: '--font-mono', subsets: ['latin'], weight: ['400', '700'] });

export const metadata: Metadata = {
  title: 'Ifeoluwa Dorcas Oluwafemi',
  description: 'Backend and AI engineer with 7 years of experience in TypeScript, PHP, Python and Java: commerce, payments and LLM workflows.',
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
