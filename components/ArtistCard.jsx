import { FaInstagram } from 'react-icons/fa';
import { useEffect, useState } from 'react';

export default function ArtistCard({ artist }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % artist.carousel.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [artist.carousel.length]);

  return (
    <div className="artist-card">
      <img src={artist.carousel[index]} alt={`${artist.name} tattoo example`} />
      <div className="artist-info">
        <h2>{artist.name}</h2>
        <p>{artist.style}</p>
        <a href={artist.ig} target="_blank" rel="noreferrer" className="ig-link">
          <FaInstagram /> Instagram
        </a>
      </div>
    </div>
  );
}
