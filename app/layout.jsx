import '../styles/global.css';
import '../styles/site.css';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Tattoo Studio',
  description: 'Custom tattoos done right.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
