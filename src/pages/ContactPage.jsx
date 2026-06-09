import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function ContactPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
