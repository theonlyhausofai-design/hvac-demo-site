import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Offers } from '../components/Offers';
import { Faq } from '../components/Faq';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function FinancingPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Offers />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
