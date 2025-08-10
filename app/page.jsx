// app/page.jsx
import Image from 'next/image';
import Script from 'next/script';
import '../styles/home.css';
import SeoHead from '../components/SeoHead';
import BreadcrumbsLd from '../components/BreadcrumbsLd';

export default function Home() {
  const site = 'https://hurtssogoodtattoos.com';
  const logo = `${site}/og-logo.png`;

  return (
    <>
      <SeoHead
        title="Tattoo Shop in Denton, TX | Hurts So Good Tattoo Studio"
        description="Looking for a tattoo shop in Denton, TX? Custom tattoos, black and grey, color realism, fine line, and walk ins. Visit us on E Hickory Street."
        url={site}
        image={logo}
      />

      {/* LocalBusiness, map, and services */}
      <Script
        id="ld-local"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TattooParlor",
            name: "Hurts So Good Tattoo Studio",
            url: site,
            image: logo,
            logo,
            telephone: "+1-940-243-7336",
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              streetAddress: "135 E Hickory St",
              addressLocality: "Denton",
              addressRegion: "TX",
              postalCode: "76201",
              addressCountry: "US"
            },
            // Denton square coords
            geo: { "@type": "GeoCoordinates", latitude: 33.2148, longitude: -97.1331 },
            sameAs: [
              "https://www.instagram.com/hurtssogoodtattoos",
              "https://maps.app.goo.gl/MT8n6U23sYCp3c2K9"
            ],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                ],
                opens: "12:00",
                closes: "02:00"
              }
            ],
            makesOffer: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Black and grey tattoos" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Color realism tattoos" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fine line tattoos" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lettering and script" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Traditional tattoos" } }
            ],
            hasMap: "https://maps.app.goo.gl/MT8n6U23sYCp3c2K9"
          })
        }}
      />

      {/* FAQ for rich results */}
      <Script
        id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Do you take walk ins in Denton?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. Walk ins are welcome when artists are available. Call for current wait times."
                }
              },
              {
                "@type": "Question",
                name: "What tattoo styles do you offer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Black and grey, color realism, fine line, lettering, traditional and custom designs."
                }
              },
              {
                "@type": "Question",
                name: "How do I book an appointment?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use our booking form or call the studio. Bring or upload reference photos for faster scheduling."
                }
              }
            ]
          })
        }}
      />
      <BreadcrumbsLd
        items={[
          { name: 'Home', url: site },
        ]}
      />
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/fallback.jpg"
        >
          <source src="/studio-bg.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className="hero-content glass">
          <h1 className="studio-name">Hurts So Good Tattoo Studio</h1>
          <p className="tagline">
            <span>Custom tattoos and walk ins.</span><br />
            Tattoo shop in Denton, TX
          </p>

          <div className="logo-wrapper">
            <Image
              src="/logo.jpg"
              alt="Hurts So Good Tattoo Studio logo"
              width={290}
              height={290}
              className="hero-logo"
              priority
            />
          </div>

          <a href="/booking" className="cta-button">Book Now</a>
          <br /><br /><br />
          <a href="/artists" className="cta-button">Meet Our Artists</a>
        </div>
      </section>
    </>
  );
}
