'use client';

import Script from 'next/script';
import { motion } from 'framer-motion';
import ArtistCard from '../../components/ArtistCard';
import '../../styles/artistAccordion.css';
import SeoHead from '../../components/SeoHead';
import { artists } from './data';
import BreadcrumbsLd from '../../components/BreadcrumbsLd';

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
  const site = 'https://hurtssogoodtattoos.com';
  const pageUrl = `${site}/artists`;
  const ogImage = `${site}/logo.jpg`;

  // Build ItemList for schema
  const itemList = artists.map((a, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    url: `${pageUrl}#${slugify(a.name)}`,
    name: a.name,
  }));

  const itemGraph = artists.map((a) => ({
    '@type': 'Person',
    name: a.name,
    jobTitle: a.role || 'Tattoo Artist',
    description: a.bio || undefined,
    image: a.img ? `${site}${a.img.startsWith('/') ? '' : '/'}${a.img}` : undefined,
    sameAs: a.ig ? [a.ig] : undefined,
    url: `${pageUrl}#${slugify(a.name)}`,
  }));

  return (
    <>
      <SeoHead
        title="About Our Artists | Hurts So Good Tattoo Studio - Denton & Austin, TX"
        description="Meet our Artists tattoo artists. Browse styles and portfolios, then book your session."
        url={pageUrl}
        image={ogImage}
      />

      {/* CollectionPage + ItemList + individual Person nodes */}
      <Script
        id="ld-artists"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Our Tattoo Artists',
            url: pageUrl,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: itemList,
            },
            '@graph': itemGraph,
          }),
        }}
      />
      {/* Breadcrumbs */}
      <BreadcrumbsLd
        items={[
          { name: 'Home', url: site },
          { name: 'Artists', url: `${site}/artists` },
        ]}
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
