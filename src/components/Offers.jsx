import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Offers() {
  const { copy, special_offers } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-white">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.offers.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.offers.heading}</h2>
        <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.offers.body}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {special_offers.map((offer, i) => (
            <div key={i} className="rounded-xl border-2 border-accent/20 bg-accent/5 p-card-pad text-left">
              <p className="font-heading text-lg font-bold text-ink">{offer.label}</p>
              <p className="mt-2 text-sm text-silver">{offer.description}</p>
            </div>
          ))}
        </div>
        {copy.offers.detail && <p className="mt-6 text-xs text-silver">{copy.offers.detail}</p>}
      </div>
    </motion.section>
  );
}
