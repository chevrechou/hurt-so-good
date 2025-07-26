'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import '../../styles/booking.css';
import SeoHead from '../../components/SeoHead';

export default function Booking() {
	const videoRef = useRef(null);
	const [status, setStatus] = useState({ state: 'idle', msg: '' });

	async function onSubmit(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const formData = new FormData(form);

		setStatus({ state: 'loading', msg: 'Sending…' });

		try {
			const res = await fetch('/api/contact', {
				method: 'POST',
				body: formData,
			});

			const json = await res.json();
			if (json.ok) {
				setStatus({ state: 'success', msg: 'Thanks! We’ll get back to you soon.' });
				form.reset();
			} else {
				setStatus({ state: 'error', msg: json.error || 'Something went wrong.' });
			}
		} catch (err) {
			setStatus({ state: 'error', msg: 'Network error. Try again.' });
		}
	}

	return (
		<>
			<SeoHead
				title="Book a Tattoo Appointment – Hurts So Good Tattoo Studio"
				description="Secure your tattoo session with one of our artists. Choose your date, style, and send in references today."
				url="https://yourdomain.com/booking"
			/>


			<section className="contact-section">
				{/* Left Side – Video + Call Info */}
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
						<p className="call-now">📞 Call us: <a href="tel:+9402437336">(940) 243-7336</a></p>
					</div>
				</motion.div>

				{/* Right Side – Form */}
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

						<form onSubmit={onSubmit} className="booking-form" encType="multipart/form-data">
							<div className="form-columns">
								{/* Left Column */}
								<div className="form-column">
									<label>
										Name
										<input name="name" type="text" placeholder="Your name" required />
									</label>

									<label>
										Email
										<input name="email" type="email" placeholder="Your email" required />
									</label>

									<label>
										Style
										<input name="style" type="text" placeholder="Black & Grey, Realism, etc." />
									</label>

									<label>
										Placement
										<input name="placement" type="text" placeholder="Forearm, back, etc." />
									</label>

									<label>
										Preferred Artist
										<input name="artist" type="text" placeholder="If you have a preference" />
									</label>

									<label>
										Preferred Date/Time
										<input name="preferredDate" type="text" placeholder="e.g. July weekends" />
									</label>
								</div>

								{/* Right Column */}
								<div className="form-column">
									<label>
										Tattoo Idea
										<textarea name="idea" placeholder="Describe your idea..." rows={3} required />
									</label>

									<label>
										Size
										<input name="size" type="text" placeholder="e.g. palm-sized, 5x5 inches" />
									</label>

									<label>
										Additional Message
										<textarea name="message" placeholder="Anything else we should know?" rows={3} />
									</label>

									<label>
										Reference Image 1
										<input name="image1" type="file" accept="image/*" />
									</label>

									<label>
										Reference Image 2
										<input name="image2" type="file" accept="image/*" />
									</label>

									<label>
										Reference Image 3
										<input name="image3" type="file" accept="image/*" />
									</label>
								</div>
							</div>

							<button type="submit" disabled={status.state === 'loading'}>
								{status.state === 'loading' ? 'Sending…' : 'Send'}
							</button>
						</form>

						{status.state !== 'idle' && (
							<p
								className={`status ${status.state === 'success' ? 'status-success' : 'status-error'}`}
							>
								{status.msg}
							</p>
						)}
					</motion.div>
				</motion.div>
			</section></>
	);
}
