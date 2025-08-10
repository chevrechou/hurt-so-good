'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaInstagram } from 'react-icons/fa';

export default function ArtistCard({ artist }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`accordion-item ${open ? 'open' : ''}`}>
      <div className="accordion-summary" onClick={() => setOpen(!open)}>
        <img className="artist-thumb" src={artist.img} alt={artist.name} />

        <div className="artist-details">
          <div className="artist-info-container">
            <div className="artist-info-left">
              <h2 className="artist-name">{artist.name}</h2>
              <div className="artist-role">{artist.role}</div>
              <div className="artist-style">
                <strong>Style:</strong> {artist.style}
              </div>
              <a
                className="ig-link"
                href={artist.ig}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram /> Instagram
              </a>
            </div>

            <div className="artist-info-right">
              <p className="artist-description">
                {artist.bio || 'No description available.'}
              </p>
            </div>
          </div>

          {artist.carousel.length > 0 && <button className="see-work">See Work</button>}
        </div>
      </div>

      {artist.carousel.length > 0 &&
        <AnimatePresence>
          {open && (
            <motion.div
              className="accordion-content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <div className="carousel">
                {artist.carousel.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Tattoo ${i + 1}`}
                    className="carousel-image"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      }
    </div>
  );
}
