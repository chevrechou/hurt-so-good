'use client';

import { motion } from 'framer-motion';
import ArtistCard from '../../components/ArtistCard';
import '../../styles/artistAccordion.css';
import SeoHead from '../../components/SeoHead';
import { artists } from './data'; // wherever you keep the array

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 0.9, y: 0 },
};

export default function Artists() {
  return (
    <>
      <SeoHead
        title="Our Tattoo Artists – Hurts So Good Tattoo Studio"
        description="Browse our artists, view their portfolios, and find the perfect match for your tattoo vision."
        url="https://yourdomain.com/artists"
        image="https://yourdomain.com/og-artists.jpg"
      />

      <motion.section
        className="artists-section with-bg-video"
        initial="hidden"
        animate="show"
        variants={containerVariants}
      >
        {/* Background video */}
        <video
          className="bg-video"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
        >
          <source src="/tattoo-2.mp4" type="video/mp4" />
          {/* <source src="/artists-bg.webm" type="video/webm" />  (optional second source) */}
          Your browser does not support the video tag.
        </video>
        <div className="bg-video-overlay" />

        <h1 className="artists-title">Meet Our Artists</h1>

        <motion.div className="accordion-list" variants={containerVariants}>
          {artists.map((a) => (
            <motion.div key={a.name} variants={itemVariants}>
              <ArtistCard artist={a} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </>
  );
}
