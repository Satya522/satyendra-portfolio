import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';

const URL_ = 'https://sk7312.vercel.app';
export const metadata: Metadata = {
  metadataBase: new URL(URL_),
  title: 'Satyendra Kumar — Java Full-Stack & AI Engineer',
  description: 'Java Full-Stack & AI Engineer (Spring Boot, Next.js, TypeScript, PostgreSQL, Gemini/MCP). BE CS 8.55 CGPA, AWS Certified, open-source contributor. Open to SDE-1 roles.',
  alternates: { canonical: '/' },
  openGraph: { title: 'Satyendra Kumar — Java Full-Stack & AI Engineer', description: '1-page recruiter brief, 4 flagship apps, 3 AI labs & engineering trade-offs.', url: URL_, images: ['/og-preview.png'], type: 'website' },
  twitter: { card: 'summary_large_image', images: ['/og-preview.png'] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: '#040406', colorScheme: 'dark' };

const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: 'Satyendra Kumar', jobTitle: 'Java Full-Stack & AI Engineer', url: URL_, image: URL_ + '/og-preview.png',
  sameAs: ['https://github.com/Satya522', 'https://linkedin.com/in/satyendra7312', 'https://leetcode.com/Satya522', 'https://www.hackerrank.com/profile/Satya522', 'https://x.com/Satyend7312'], address: { '@type': 'PostalAddress', addressLocality: 'Thane', addressRegion: 'Maharashtra', addressCountry: 'IN' } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-spotlight" className="skip-link">Skip to content</a>
        {children}
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
