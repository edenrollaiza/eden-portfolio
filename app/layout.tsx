import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://eden-rollaiza-doldol.edenrollaizad.chatgpt.site'),
  title: 'Eden Rollaiza Doldol — Software Engineer · Full Stack Developer',
  description: 'Software Engineer and Full Stack Developer specializing in modern web applications, UI/UX design, graphic design, AI automation, and digital technology.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Eden Rollaiza Doldol — Software Engineer · Full Stack Developer',
    description: 'Building digital products where engineering meets design.',
    type: 'website',
    images: [{ url: '/og.png', width: 1792, height: 1024, alt: 'Eden Rollaiza Doldol portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eden Rollaiza Doldol — Software Engineer · Full Stack Developer',
    description: 'Building digital products where engineering meets design.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<Footer /></body></html>;
}
