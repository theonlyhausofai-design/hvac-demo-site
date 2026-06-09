import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { ServiceAreas } from '../components/ServiceAreas';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function ServiceAreasPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <ServiceAreas />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
