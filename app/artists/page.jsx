'use client';

import { motion } from 'framer-motion';
import ArtistCard from '../../components/ArtistCard';
import '../../styles/artistAccordion.css';
import { artists } from './data';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.35 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 0.9, y: 0 },
};

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function Artists() {
  return (
    <>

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
          poster="/fallback.jpg"
        >
          <source src="/tattoo-2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="bg-video-overlay" />

        <h1 className="artists-title">Meet Our Artists</h1>

        <motion.div className="accordion-list" variants={containerVariants}>
          {artists.map((a) => (
            <motion.div key={a.name} id={slugify(a.name)} variants={itemVariants}>
              <ArtistCard artist={a} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </>
  );
}
