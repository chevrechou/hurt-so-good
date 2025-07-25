'use client';
import { useRef } from 'react';
import '../../styles/contact.css';

export default function Contact() {
  const videoRef = useRef(null);

  return (
    <section className="contact-section">
      {/* Left Side – Video */}
      <div className="video-side">
        <video
          ref={videoRef}
          className="contact-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/tattoo-1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay" />
        <div className="video-caption">
          <h2>Book your next tattoo</h2>
          <p>Let us bring your vision to skin.</p>
        </div>
      </div>

      {/* Right Side – Form */}
      <div className="form-side">
        <div className="glass-card">
          <h2>Contact</h2>
          <form>
            <label>Name</label>
            <input type="text" placeholder="Your name" />

            <label>Email</label>
            <input type="email" placeholder="Your email" />

            <label>Message</label>
            <textarea placeholder="Write your message..." rows={5}></textarea>

            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </section>
  );
}
