import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Reviews } from '../components/Reviews';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function ReviewsPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Reviews />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
