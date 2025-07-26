import Image from 'next/image';
import '../styles/home.css';

export default function Home() {
  return (
    <section className="hero">
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src="/studio-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="hero-overlay" />

      <div className="hero-content glass">
        {/* Logo */}


        <h1 className="studio-name">Hurts So Good Tattoo Studio</h1>
        <p className="tagline">
          <span>Custom Tattoos.</span>
          <span>Walk-ins.</span>
          <span>Professional Piercings.</span><br />
          Denton, TX 📍
        </p>

        <div className="logo-wrapper">
          <Image
            src="/logo.jpg"
            alt="Hurts So Good Tattoo Studio Logo"
            width={320}
            height={320}
            className="hero-logo"
            priority
          />
        </div>

        <a href="/booking" className="cta-button">Book Now</a>
      </div>
    </section>
  );
}
