import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Process() {
  const { copy, process_steps } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-primary text-white" id="process">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.process.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold lg:text-4xl">{copy.process.heading}</h2>
        <p className="mt-3 text-white/70 max-w-2xl mx-auto">{copy.process.body}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {process_steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white text-xl font-bold">{step.n || i + 1}</div>
              <h3 className="font-heading text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-white/70">{step.body}</p>
            </div>
          ))}
        </div>
        {copy.process.badgeText && (
          <div className="mt-10 inline-flex flex-col items-center rounded-xl bg-white/10 px-8 py-4">
            <span className="text-2xl font-bold text-accent">{copy.process.badgeText}</span>
            <span className="text-sm text-white/70">{copy.process.badgeSubtext}</span>
          </div>
        )}
      </div>
    </motion.section>
  );
}
