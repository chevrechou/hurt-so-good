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
    default: 'Hurts So Good Tattoo Studio | Tattoo Shop in Denton, TX',
    template: '%s | Hurts So Good Tattoo Studio',
  },
  description:
    'Hurts So Good Tattoo Studio in Denton, TX offers custom tattoos, black and grey, color realism, traditional, and fine line. Walk ins welcome on E Hickory Street.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Hurts So Good Tattoo Studio',
    title: 'Tattoo Shop in Denton, TX | Hurts So Good Tattoo Studio',
    description:
      'Custom tattoos in Denton, TX. Black and grey, color realism, traditional, and fine line. Walk ins welcome.',
    images: [{ url: '/logo.jpg', width: 1200, height: 630, alt: 'Hurts So Good Tattoo Studio' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tattoo Shop in Denton, TX | Hurts So Good Tattoo Studio',
    description:
      'Custom tattoos in Denton, TX. Black and grey, color realism, traditional, and fine line. Walk ins welcome.',
    images: ['/logo.jpg'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: '/favicon.ico' },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TattooParlor',
    name: 'Hurts So Good Tattoo Studio',
    url: 'https://hurtssogoodtattoos.com',
    image: 'https://hurtssogoodtattoos.com/logo.jpg',
    logo: 'https://hurtssogoodtattoos.com/logo.jpg',
    telephone: '+1-940-243-7336',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '135 E Hickory St',
      addressLocality: 'Denton',
      addressRegion: 'TX',
      postalCode: '76201',
      addressCountry: 'US',
    },
    sameAs: [
      'https://www.instagram.com/hurtssogoodtattoos',
      'https://maps.app.goo.gl/MT8n6U23sYCp3c2K9',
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
