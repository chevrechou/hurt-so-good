// app/layout.jsx
import '../styles/global.css';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer';
import { Inter } from 'next/font/google';

// ✅ correct imports
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  metadataBase: new URL('https://hurtssogoodtattoos.com'),
  title: {
    default: 'Hurts So Good Tattoo Studio | Custom Tattoos & Walk-Ins in Denton & Austin, TX',
    template: '%s | Hurts So Good Tattoo Studio',
  },
  description:
    'Custom tattoos and walk-ins in Texas. Two locations Denton and Austin. Black and grey, color realism, traditional, and fine line.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Hurts So Good Tattoo Studio',
    title: 'Custom Tattoos & Walk-Ins in Denton & Austin, TX | Hurts So Good Tattoo Studio',
    description:
      'Texas tattoo studio for custom work and walk-ins. Denton and Austin locations. Black and grey, color realism, traditional, and fine line.',
    images: [{ url: '/logo.jpg', width: 1200, height: 630, alt: 'Hurts So Good Tattoo Studio' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Tattoos & Walk-Ins in Denton & Austin, TX | Hurts So Good Tattoo Studio',
    description:
      'Custom tattoos across Texas with walk-ins welcome. Denton and Austin locations.',
    images: ['/logo.jpg'],
  },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  icons: { icon: '/favicon.ico' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head></head>
      <body className={inter.className}>
        <Header />
        <main className="container">{children}</main>
        <Footer />
        {/* Analytics components belong at the end of body */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
