import Image from 'next/image';
import '../styles/home.css';

export default function Home() {
  return (
    <>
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
            <span>Custom tattoos, black & grey, color realism, fine line, and traditional.</span><br />
            Walk-ins always welcome in Denton & Austin, TX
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