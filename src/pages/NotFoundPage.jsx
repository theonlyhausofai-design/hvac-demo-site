import { Link } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function NotFoundPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="py-section-gap-lg text-center">
        <h1 className="font-heading text-6xl font-bold text-primary">404</h1>
        <p className="mt-4 text-lg text-silver">Page not found.</p>
        <Link to="/" className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-accent-dark transition-colors">
          Back to Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
