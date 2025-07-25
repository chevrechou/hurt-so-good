'use client';
import { useEffect, useRef } from 'react';
import '../styles/studio-slider.css';

export default function StudioSlider() {
  const images = [
    'https://placehold.co/800x500?text=Studio+1',
    'https://placehold.co/800x500?text=Studio+2',
    'https://placehold.co/800x500?text=Studio+3',
    'https://placehold.co/800x500?text=Studio+4',
    'https://placehold.co/800x500?text=Studio+5',
  ];

  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  // Optional auto-scroll
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      scrollBy(1);
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  function scrollBy(direction) {
    const slider = sliderRef.current;
    const slideWidth = slider.firstChild.offsetWidth + 16;
    slider.scrollBy({ left: slideWidth * direction, behavior: 'smooth' });
  }

  return (
    <section className="studio-slider-section">
      <h2>Inside the Studio</h2>
      <div className="slider-wrapper">
        <button className="slider-arrow left" onClick={() => scrollBy(-1)}>&larr;</button>
        <div className="studio-slider" ref={sliderRef}>
          {images.map((src, idx) => (
            <div className="studio-slide" key={idx}>
              <img src={src} alt={`Studio ${idx + 1}`} />
            </div>
          ))}
        </div>
        <button className="slider-arrow right" onClick={() => scrollBy(1)}>&rarr;</button>
      </div>
    </section>
  );
}
