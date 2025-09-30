import { FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import '../styles/footer.css';
import Image from 'next/image';

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-content three-column">
				{/* Left: Contact Info */}
				<div className="footer-left">
					<h4>Hurts So Good Tattoo Studio</h4>
					<br />
					<div className="footer-location">
						<p><strong>Denton</strong></p>
						<p>
							<a
								href="https://maps.app.goo.gl/MT8n6U23sYCp3c2K9"
								target="_blank"
								rel="noreferrer"
							>
								135 E Hickory St, Denton, TX
							</a>
						</p>
						<p><a href="tel:+19402437336">(940) 243-7336</a></p>
					</div>

					<div className="footer-location">
						<p><strong>Austin</strong></p>
						<p>
							<a
								href="https://www.google.com/maps/place/?q=place_id:ChIJuTuzu77KRIYRkDg2Qvplpqc"
								target="_blank"
								rel="noreferrer"
							>
								4612 Burnet Rd, Austin, TX 78756
							</a>
						</p>
						<p><a href="tel:+19515079998">(951) 507-9998</a></p>
					</div>
				</div>

				{/* Center: Logo */}
				<div className="footer-center">
					<Image
						src="/logo.jpg"
						alt="Studio Logo"
						className="footer-logo"
						width={320}
						height={320}
					/>
				</div>

				{/* Right: Hours + Social Links */}
				<div className="footer-right">
					<div className="footer-info">
						<h3>Hours</h3>
						<p><strong>Monday – Thursday:</strong> 12 PM – 12 AM</p>
						<p><strong>Friday & Saturday:</strong> 12 PM – 2 AM</p>
						<p><strong>Sunday:</strong> 12 PM – 12 AM</p>
					</div>
					<div className="footer-info">
						<h4>Follow Us</h4>
						<div className="footer-icons">
							<a
								href="https://www.instagram.com/hurtssogoodtattoos"
								target="_blank"
								rel="noreferrer"
								aria-label="Instagram"
							>
								<FaInstagram />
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
