import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Blog } from '../components/Blog';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export function BlogPage() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Blog />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
