import { FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content three-column">
        <div className="footer-left">
          <p>Hurts So Good Tattoo Studio</p>
          <p>135 E Hickory St, Denton, TX</p>
          <p><a href="tel:+19402437336">(940) 243‑7336</a></p>
        </div>

        <div className="footer-center">
          <img src="/logo.png" alt="Studio Logo" className="footer-logo" />
        </div>

        <div className="footer-right">
          <h4>Follow Us</h4>
          <div className="footer-icons">
            <a
              href="https://www.instagram.com/hurtssogoodtattoostudio/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://maps.google.com?q=Hurts+So+Good+Tattoo+Studio"
              target="_blank"
              rel="noreferrer"
              aria-label="Google Maps"
            >
              <FaMapMarkerAlt />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Hurts So Good Tattoo Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
