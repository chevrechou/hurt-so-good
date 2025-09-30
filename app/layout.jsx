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
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: '/favicon.ico' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Hurts So Good Tattoo Studio',
    url: 'https://hurtssogoodtattoos.com',
    logo: 'https://hurtssogoodtattoos.com/logo.jpg',
    image: 'https://hurtssogoodtattoos.com/logo.jpg',
    sameAs: [
      'https://www.instagram.com/hurtssogoodtattoos',
      'https://maps.app.goo.gl/MT8n6U23sYCp3c2K9',
    ],
    department: [
      {
        '@type': 'TattooParlor',
        name: 'Hurts So Good Tattoo Studio - Denton',
        telephone: '+1-940-243-7336',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '135 E Hickory St',
          addressLocality: 'Denton',
          addressRegion: 'TX',
          postalCode: '76201',
          addressCountry: 'US',
        },
      },
      {
        '@type': 'TattooParlor',
        name: 'Hurts So Good Tattoo Studio - Austin',
        telephone: '+1-951-507-9998',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '4612 Burnet Rd',
          addressLocality: 'Austin',
          addressRegion: 'TX',
          postalCode: '78756',
          addressCountry: 'US',
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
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
