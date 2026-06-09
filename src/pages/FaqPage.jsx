import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Faq } from '../components/Faq';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function FaqPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
