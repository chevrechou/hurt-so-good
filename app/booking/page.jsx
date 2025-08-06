'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import '../../styles/booking.css';
import SeoHead from '../../components/SeoHead';
import InstagramEmbed from '../../components/InstagramEmbed';

export default function Booking() {
	const videoRef = useRef(null);

	return (
		<>
			<SeoHead
				title="Book a Tattoo Appointment – Hurts So Good Tattoo Studio"
				description="Secure your tattoo session with one of our artists. Choose your date, style, and send in references today."
				url="https://hurtssogoodtattoo.com/booking"
			/>

			<section className="contact-section">
				{/* Left Side – Video */}
				<motion.div
					className="video-side"
					initial={{ opacity: 0, x: -50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
				>
					<video
						ref={videoRef}
						className="contact-video"
						autoPlay
						loop
						muted
						playsInline
						preload="none"
					>
						<source src="/tattoo-4.mp4" type="video/mp4" />
						Your browser does not support the video tag.
					</video>
					<div className="video-overlay" />
					<div className="video-caption">
						<h2>Book your next tattoo</h2>
						<p>Let us bring your vision to skin.</p>
						<p className="call-now">
							📞 Call us: <a href="tel:+19402437336">(940) 243-7336</a>
						</p>
					</div>
				</motion.div>

				{/* Right Side – External Google Form Button */}
				<motion.div
					className="form-side"
					initial={{ opacity: 0, x: 50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
				>
					<motion.div
						className="glass-card"
						initial={{ scale: 0.95, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.2 }}
					>
						<h2>Booking Consultation</h2>
						<div>
							<p>
								Fill out our secure booking form with your tattoo idea and reference photos.
							</p>
						</div>
						<div className="button-wrapper">
							<a
								className="cta-button"
								href="https://forms.gle/aXChoF1UXQLjXYm49"
								target="_blank"
								rel="noopener noreferrer"
							>
								Open Booking Form
							</a>
						</div>
						<InstagramEmbed />
					</motion.div>
				</motion.div>
			</section>
		</>
	);
}
