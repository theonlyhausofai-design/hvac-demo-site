import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { Services } from '../components/Services';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Reviews } from '../components/Reviews';
import { Process } from '../components/Process';
import { ServiceAreas } from '../components/ServiceAreas';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function HomePage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyChooseUs />
        <Reviews />
        <Process />
        <ServiceAreas />
        <Cta />
      </main>
      <Footer />
    </>
  );
}