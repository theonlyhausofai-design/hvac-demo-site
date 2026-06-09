import { Link } from 'react-router-dom';
import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from './motion';

export function Services() {
  const { copy, services } = brandDNA;
  return (
    <motion.section className="py-section-gap lg:py-section-gap-lg bg-white" id="services" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.services.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.services.heading}</h2>
        <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.services.body}</p>
        <motion.div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          {services.map((svc, i) => (
            <motion.div key={i} variants={staggerItem} whileHover={{ y: -4, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }} className="rounded-xl border border-neutral-dim bg-neutral p-card-pad text-left transition-shadow cursor-pointer">
              {svc.iconPath && <img src={svc.iconPath} alt="" className="h-10 w-10 mb-4" aria-hidden="true" />}
              <h3 className="font-heading text-lg font-bold text-ink">{svc.name}</h3>
              {svc.body && <p className="mt-2 text-sm text-silver">{svc.body}</p>}
              <Link to={`/services#${svc.slug}`} className="mt-3 inline-block text-sm font-semibold text-accent hover:text-accent-dark transition-colors">
                Learn More &rarr;
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
