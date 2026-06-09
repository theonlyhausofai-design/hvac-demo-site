import { Link } from 'react-router-dom';
import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function ServiceAreas() {
  const { copy, serviceAreas } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-neutral" id="service-areas">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.serviceAreas.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.serviceAreas.heading}</h2>
        <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.serviceAreas.body}</p>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {serviceAreas.map((city, i) => (
            <Link key={i} to={`/service-areas#${typeof city === 'string' ? city.toLowerCase().replace(/\s+/g, '-') : ''}`} className="rounded-lg border border-neutral-dim bg-white px-4 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors">
              {typeof city === 'string' ? city : city.name}
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
