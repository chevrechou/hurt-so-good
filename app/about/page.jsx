import '../../styles/about.css';
import Head from 'next/head';

export default function About() {
	return (
		<>
			<Head>
				<title>About | Hurts So Good Tattoo Studio | Denton, TX</title>
				<meta
					name="description"
					content="Learn more about Hurts So Good Tattoo Studio in Denton, TX. Discover our artists, styles, and what makes us one of the top-rated shops in town." />
				<meta name="robots" content="index, follow" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</Head>

			{/* Main About Section */}
			<section className="about-section">
				<div className='about-header'>
					<h1>About Us</h1>
				</div>
				{/* Text Section */}
				<div className="about-text">
					<p>
						We’re more than a tattoo shop — we’re a creative home for body art. At Hurts So Good Tattoo Studio,
						we’re proud to be one of the highest-rated shops in Denton, known for our
						welcoming atmosphere, talented artists, and commitment to giving every client a
						great experience. Whether you’re coming in for your first tattoo or your 15th,
						we strive to make you feel comfortable, heard, and inspired. From bold custom pieces
						to clean, professional piercings, our team delivers precision with personality — and customer service
						that goes the extra mile.
					</p>
				</div>

				<div className="about-video">
					<video src="/tattoo-3.mp4" autoPlay muted loop playsInline />
					<p>Your browser does not support the video tag. Watch tattoo artists in action at Hurts So Good Tattoo Studio.</p>
				</div>
				{/* Text Section */}
				<div className="about-text">
					<p>
						Our artists don’t just stay local — we regularly attend national tattoo
						conventions, staying inspired and bringing fresh styles back to the shop.
						Each artist brings their own passion and expertise, covering a wide range of
						styles including Black & Grey realism, Traditional Americana, fine line,
						Japanese, and geometric. Whatever your vision, we’ll collaborate with you to create something
						truly personal. At Hurts So Good, we believe tattoos should be more than just ink — they should be unforgettable.
					</p>
				</div>
				{/* Map Section */}
				<div className="about-map">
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
				</div>
			</section>
		</>
	);
}
