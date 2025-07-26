'use client';

import { motion } from 'framer-motion';
import ArtistCard from '../../components/ArtistCard';
import '../../styles/artistAccordion.css';
import { artists } from './data'; // or your artist list directly
import SeoHead from '../../components/SeoHead';

const containerVariants = {
	hidden: {},
	show: {
		transition: {
			staggerChildren: 0.5,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	show: { opacity: 1, y: 0 },
};

export default function Artists() {
	return (
		<>
		<SeoHead
			title="Our Tattoo Artists – Hurts So Good Tattoo Studio"
			description="Browse our artists, view their portfolios, and find the perfect match for your tattoo vision."
			url="https://yourdomain.com/artists" />
			<motion.section
				className="artists-section"
				initial="hidden"
				animate="show"
				variants={containerVariants}
			>
				<h1 className="artists-title">Meet Our Artists</h1>
				<motion.div className="accordion-list" variants={containerVariants}>
					{artists.map((a) => (
						<motion.div key={a.name} variants={itemVariants}>
							<ArtistCard artist={a} />
						</motion.div>
					))}
				</motion.div>
			</motion.section></>
	);
}
