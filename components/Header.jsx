'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import '../styles/header.css';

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
		setMenuOpen(false); // auto-close on link click
	};

	return (
		<header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
			<div className="container header-inner">
				<Link href="/" className="logo">Tattoo Studio</Link>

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
					<Link href="/contact" onClick={handleNavClick}>Contact</Link>
				</nav>
			</div>
		</header>
	);
}
