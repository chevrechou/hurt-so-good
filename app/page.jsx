import '../styles/home.css';
export default function Home() {
  return (
  <section className="hero">
  <video className="hero-video" autoPlay loop muted playsInline playbackRate={0.5}>
    <source src="/studio-bg.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  <div className="hero-overlay" />

  <div className="hero-content glass">
    <h1 className="studio-name">Hurts So Good Tattoo Studio</h1>
    <p className="tagline">Custom Tattoos. Walk-ins Welcome. Denton, TX 📍</p>
    <a href="/contact" className="cta-button">Book Now</a>
  </div>
</section>

  );
}
