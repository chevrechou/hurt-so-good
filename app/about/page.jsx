'use client';
import '../../styles/about.css';
import Head from 'next/head';
import { motion } from 'framer-motion';
import SeoHead from '../../components/SeoHead';

export default function About() {
	return (
		<>
			<SeoHead
				title="About Our Artists – Hurts So Good Tattoo Studio"
				description="Meet our team of talented tattoo artists and learn about their unique styles and inspirations."
				url="https://yourdomain.com/about"
			/>


			<section className="about-section">
				<motion.div
					className="about-header"
					initial={{ opacity: 0, y: -40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					<h1>About Us</h1>
				</motion.div>

				<motion.div
					className="about-text"
					initial={{ opacity: 0, x: -50 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<p>
						We’re more than a tattoo shop — we’re a creative home for body art. At Hurts So Good Tattoo Studio,
						we’re proud to be one of the highest-rated shops in Denton, Texas known for our
						welcoming atmosphere, talented artists, and commitment to giving every client a
						great experience. Whether you’re coming in for your first tattoo or your 15th,
						we strive to make you feel comfortable, heard, and inspired. From bold custom pieces
						to clean, fineline designs, our team delivers precision with personality — and customer service
						that goes the extra mile.
					</p>
				</motion.div>

				<motion.div
					className="about-video"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					transition={{ duration: 1 }}
					viewport={{ once: true }}
				>
					<video src="/tattoo-3.mp4" autoPlay muted loop playsInline preload="none" />
				</motion.div>

				<motion.div
					className="about-text"
					initial={{ opacity: 0, x: 50 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<p>
						Our artists don’t just stay local — we regularly attend national tattoo
						conventions, staying inspired and bringing fresh styles back to the shop.
						Each artist brings their own passion and expertise, covering a wide range of
						styles including Black & Grey realism, Traditional Americana, fine line,
						Japanese, and geometric. Whatever your vision, we’ll collaborate with you to create something
						truly personal. At Hurts So Good, we believe tattoos should be more than just ink — they should be unforgettable.
					</p>
				</motion.div>

				<motion.div
					className="about-gallery"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<h2 className="gallery-title">Inside the Studio</h2>
					<div className="gallery-grid">
						<img src="/fun/gang.jpg" alt="Tattoo 1" />
						<img src="/fun/triplet.jpg" alt="Tattoo 2" />
						<img src="/fun/couple.jpg" alt="Tattoo 3" />
						<img src="/fun/girls.jpg" alt="Tattoo 4" />
						<img src="/fun/double.jpg" alt="Tattoo 5" />
						<img src="/fun/cute.jpg" alt="Tattoo 6" />
					</div>
				</motion.div>

				<motion.div
					className="about-map"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<iframe
						title="Hurts So Good Tattoo Studio Map"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.748790377379!2d-97.13202732425027!3d33.215319673509566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864dca5aa0198993%3A0x42bbfe56fb7fa7b!2sHurts%20So%20Good%20Tattoo%20Studio!5e0!3m2!1sen!2sus!4v1721840000000"
						width="100%"
						height="350"
						allowFullScreen=""
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					></iframe>
					<a
						href="https://www.google.com/maps/place/Hurts+So+Good+Tattoo+Studio/@33.2153197,-97.1320273,17z"
						target="_blank"
						rel="noopener noreferrer"
						className="map-link"
					>
						📍 View on Google Maps
					</a>
				</motion.div>
			</section>
		</>
	);
}
