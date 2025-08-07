'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import '../styles/header.css';
import { FaInstagram } from 'react-icons/fa';

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		function onScroll() {
			setScrolled(window.scrollY > 50);
		}
		window.addEventListener('scroll', onScroll);
		
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const handleNavClick = () => {
		setMenuOpen(false);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	return (
		<header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
			<div className="container header-inner">
				<Link href="/" className="logo">
					<div className="logo-text">
						<div>Hurts So Good</div>
						<Image
							src="/logo.jpg"
							alt="Hurts So Good Tattoo Studio Logo"
							width={40}
							height={40}
							className="logo-image"
						/>
					</div>
				</Link>

				{/* Hamburger */}
				<button
					className={`burger ${menuOpen ? 'open' : ''}`}
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle navigation"
				>
					<span className="bar" />
					<span className="bar" />
					<span className="bar" />
				</button>

				{/* Nav */}
				<nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
					<Link href="/" onClick={handleNavClick}>Home</Link>
					<Link href="/about" onClick={handleNavClick}>About</Link>
					<Link href="/artists" onClick={handleNavClick}>Artists</Link>
					<Link href="/booking" onClick={handleNavClick}>Booking</Link>
					<Link href="https://www.instagram.com/hurtssogoodtattoostudio/"
						className='social-link'
						target="_blank"
						rel="noreferrer" >
						<FaInstagram />
					</Link>
				</nav>
			</div>
		</header>
	);
}
