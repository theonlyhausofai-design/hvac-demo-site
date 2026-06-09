import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Founder() {
  const { copy, team } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:flex lg:items-center lg:gap-12">
        <div className="lg:w-1/2">
          <img src="/team/founder.jpg" alt={team.founder.name} className="rounded-2xl shadow-card-lg w-full object-cover aspect-[4/5]" loading="lazy" />
        </div>
        <div className="mt-8 lg:mt-0 lg:w-1/2">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.founder.label}</span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.founder.heading}</h2>
          <p className="mt-4 text-silver leading-relaxed">{copy.founder.para1}</p>
          <p className="mt-3 text-silver leading-relaxed">{copy.founder.para2}</p>
          {copy.founder.visionLabel && (
            <div className="mt-6 rounded-xl bg-neutral p-card-pad">
              <p className="text-xs font-bold uppercase tracking-wider text-accent">{copy.founder.visionLabel}</p>
              <p className="mt-1 text-sm text-ink">{copy.founder.vision}</p>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
