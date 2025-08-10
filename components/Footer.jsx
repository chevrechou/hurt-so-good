import { FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import '../styles/footer.css';
import Image from 'next/image';

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-content three-column">
				{/* Left: Contact Info + Hours */}
				<div className="footer-left">
					<h4 >Hurts So Good Tattoo Studio</h4>
					<p>135 E Hickory St, Denton, TX</p>
					<p><a href="tel:+19402437336">(940) 243‑7336</a></p>
				</div>

				{/* Center: Leave empty or insert a future element */}
				<div className="footer-center">
					<Image src="/logo.jpg"
						alt="Studio Logo"
						className="footer-logo"
						width={320}
						height={320} />
				</div>

				{/* Right: Social Links */}
				<div className="footer-right">
					<div className='footer-info'>
						<h3>Hours</h3>
						<p><strong>Monday – Thursday:</strong> 12 PM – 12 AM</p>
						<p><strong>Friday & Saturday:</strong> 12 PM – 2 AM</p>
						<p><strong>Sunday:</strong> 12 PM – 12 AM</p>
					</div>
					<div className='footer-info'>
						<h4>Follow Us</h4>
						<div className="footer-icons">
							<a
								href="https://www.instagram.com/hurtssogoodtattoosstudio/"
								target="_blank"
								rel="noreferrer"
								aria-label="Instagram"
							>
								<FaInstagram />
							</a>
							<a
								href="https://maps.app.goo.gl/XwgopKXYbV3fsevZ8"
								target="_blank"
								rel="noreferrer"
								aria-label="Google Maps"
							>
								<FaMapMarkerAlt />
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className="footer-bottom">
				<p>&copy; {new Date().getFullYear()} Hurts So Good Tattoo Studio. All rights reserved.</p>
			</div>
		</footer>
	);
}
