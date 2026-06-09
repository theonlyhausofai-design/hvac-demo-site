import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function WhyChooseUs() {
  const { copy, why_choose_us } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-neutral" id="why-us">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.whyChoose.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.whyChoose.heading}</h2>
        <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.whyChoose.body}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why_choose_us.map((item, i) => (
            <div key={i} className="rounded-xl bg-white p-card-pad shadow-card text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent font-bold">{i + 1}</div>
              <h3 className="font-heading text-base font-bold text-ink">{typeof item === 'string' ? item : item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
