import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Founder } from '../components/Founder';
import { Gallery } from '../components/Gallery';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function AboutPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Founder />
        <Gallery />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
