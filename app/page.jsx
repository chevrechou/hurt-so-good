import Image from 'next/image';
import '../styles/home.css';
import SeoHead from '../components/SeoHead';

export default function Home() {
  return (
    <>
      <SeoHead
        title="Hurts So Good Tattoo Studio – Denton, TX"
        description="Custom tattoos, professional service, and walk-ins welcome at Hurts So Good Tattoo Studio in Denton, TX."
        url="https://yourdomain.com" />

      <section className="hero">
        <video className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="none" // ← Prevents auto-downloading on load
          poster="/fallback.jpg">
          <source src="/studio-bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="hero-overlay" />

        <div className="hero-content glass">
          {/* Logo */}


          <h1 className="studio-name">Hurts So Good Tattoo Studio</h1>
          <p className="tagline">
            <span>Custom Tattoos & Walk-ins.</span>
            <br />

            The Premier Tattoo Studio in Denton, TX 📍
          </p>

          <div className="logo-wrapper">
            <Image
              src="/logo.jpg"
              alt="Hurts So Good Tattoo Studio Logo"
              width={320}
              height={320}
              className="hero-logo"
              priority />
          </div>

          <a href="/booking" className="cta-button">Book Now</a>
          <br /><br /><br />
          <a href="/artists" className="cta-button">Meet the Artists</a>
        </div>
      </section >
    </>
  );
}
