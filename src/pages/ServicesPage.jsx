import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Services } from '../components/Services';
import { Process } from '../components/Process';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function ServicesPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Services />
        <Process />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
