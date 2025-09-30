'use client';

import Script from 'next/script';
import '../../styles/about.css';
import { motion } from 'framer-motion';
import SeoHead from '../../components/SeoHead';
import BreadcrumbsLd from '../../components/BreadcrumbsLd';

export default function About() {
	const site = 'https://hurtssogoodtattoos.com';
	const pageUrl = `${site}/about`;
	const ogImage = `${site}/logo.jpg`;

	return (
		<>
			<SeoHead
				title="About Our Artists | Hurts So Good Tattoo Studio - Denton & Austin, TX"
				description="Hurts So Good Tattoo Studio is a top-rated Texas tattoo shop with locations in Denton and Austin. We specialize in custom tattoos, color realism, black & grey, fine line, and traditional designs. Friendly artists, clean work, and a comfortable experience from idea to aftercare."
				url={pageUrl}
				image={ogImage}
			/>

			{/* AboutPage + Organization with two locations */}
			<Script
				id="ld-about"
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "AboutPage",
						name: "About Our Artists",
						url: pageUrl,
						mainEntity: {
							"@type": "Organization",
							name: "Hurts So Good Tattoo Studio",
							url: site,
							image: ogImage,
							logo: ogImage,
							sameAs: [
								"https://www.instagram.com/hurtssogoodtattoos",
								"https://maps.app.goo.gl/MT8n6U23sYCp3c2K9"
							],
							department: [
								{
									"@type": "TattooParlor",
									name: "Hurts So Good Tattoo Studio - Denton",
									telephone: "+1-940-243-7336",
									priceRange: "$$",
									address: {
										"@type": "PostalAddress",
										streetAddress: "135 E Hickory St",
										addressLocality: "Denton",
										addressRegion: "TX",
										postalCode: "76201",
										addressCountry: "US"
									},
									geo: { "@type": "GeoCoordinates", latitude: 33.21532, longitude: -97.13203 },
									openingHoursSpecification: [
										{
											"@type": "OpeningHoursSpecification",
											dayOfWeek: [
												"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
											],
											opens: "12:00",
											closes: "02:00"
										}
									],
									hasMap: "https://maps.app.goo.gl/MT8n6U23sYCp3c2K9"
								},
								{
									"@type": "TattooParlor",
									name: "Hurts So Good Tattoo Studio - Austin",
									telephone: "+1-951-507-9998",
									priceRange: "$$",
									address: {
										"@type": "PostalAddress",
										streetAddress: "4612 Burnet Rd",
										addressLocality: "Austin",
										addressRegion: "TX",
										postalCode: "78756",
										addressCountry: "US"
									},
									geo: { "@type": "GeoCoordinates", latitude: 30.3223, longitude: -97.7391 },
									openingHoursSpecification: [
										{
											"@type": "OpeningHoursSpecification",
											dayOfWeek: [
												"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
											],
											opens: "12:00",
											closes: "00:00"
										}
									],
									hasMap: "https://maps.app.goo.gl/" // add your Austin maps link
								}
							]
						}
					})
				}}
			/>

			<BreadcrumbsLd
				items={[
					{ name: 'Home', url: site },
					{ name: 'About', url: `${site}/about` },
				]}
			/>

			<section className="about-section">
				<motion.div
					className="about-header"
					initial={{ opacity: 0, y: -40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.2 }}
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
						We are a creative home for body art in Texas with studios in Denton and Austin.
						Our team is known for a friendly vibe, clean work, and strong customer care.
						First tattoo or fifteenth, we keep you comfortable and involved from idea to aftercare.
						From bold custom pieces to clean fine line designs, we aim for precision and great service.
					</p>
				</motion.div>

				<motion.div
					className="about-video"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					transition={{ duration: 1 }}
					viewport={{ once: true }}
				>
					<video
						src="/tattoo-3.mp4"
						autoPlay
						muted
						loop
						playsInline
						preload="none"
						poster="/fallback.jpg"
					/>
				</motion.div>

				<motion.div
					className="about-text"
					initial={{ opacity: 0, x: 50 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<p>
						Our artists bring years of experience and a true passion for the craft. We offer a wide
						range of styles including black and grey realism, blackwork, American traditional, fine
						line, Japanese, and geometric. We take the time to listen, collaborate, and make sure your
						tattoo feels personal and looks amazing for years to come.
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
						<img src="/fun/gang.jpg" alt="Group at the tattoo studio" loading="lazy" />
						<img src="/fun/triplet.jpg" alt="Three friends with fresh tattoos" loading="lazy" />
						<img src="/fun/couple.jpg" alt="Couple tattoo session" loading="lazy" />
						<img src="/fun/girls.jpg" alt="Friends day at the shop" loading="lazy" />
						<img src="/fun/double.jpg" alt="Two artists at work" loading="lazy" />
						<img src="/fun/cute.jpg" alt="Fine line script piece" loading="lazy" />
					</div>
				</motion.div>

				{/* Visit Us - two maps */}
				<motion.div
					className="about-map"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
				>
					<h1>Visit Us</h1>

					{/* Denton */}
					<h3>Denton, TX</h3>
					<iframe
						title="Hurts So Good Tattoo Studio map - Denton, TX"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.748790377379!2d-97.13202732425027!3d33.215319673509566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864dca5aa0198993%3A0x42bbfe56fb7fa7b!2sHurts%20So%20Good%20Tattoo%20Studio!5e0!3m2!1sen!2sus!4v1721840000000"
						width="100%"
						height="350"
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					/>
					<a
						href="https://maps.app.goo.gl/MT8n6U23sYCp3c2K9"
						target="_blank"
						rel="noopener noreferrer"
						className="map-link"
					>
						View Denton on Google Maps
					</a>

					{/* Austin */}
					<br /><br /><br />
					<h3>Austin, TX</h3>
					<iframe
						title="Hurts So Good Tattoo Studio map - Austin, TX"
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3444.1847595401086!2d-97.74068969999999!3d30.3172621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644cbbe5b333ab9%3A0xa73652fac4183e92!2sHurts%20So%20Good%20Tattoo%20Studio!5e0!3m2!1sen!2sus!4v1759253000777!5m2!1sen!2sus" 
						width="100%"
						height="350"
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
					/>
					<a
						href="https://www.google.com/maps/place/?q=place_id:ChIJuTuzu77KRIYRkDg2Qvplpqc"// add your Austin maps short link
						target="_blank"
						rel="noopener noreferrer"
						className="map-link"
					>
						View Austin on Google Maps
					</a>
				</motion.div>
			</section>
		</>
	);
}
