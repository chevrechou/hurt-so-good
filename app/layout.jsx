import '../styles/global.css';
import '../styles/site.css';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Tattoo Studio',
  description: 'Custom tattoos done right.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html >
  );
}
