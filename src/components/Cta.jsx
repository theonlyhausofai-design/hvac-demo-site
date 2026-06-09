import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Cta() {
  const { copy, contact } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-primary-dark text-white" id="cta">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.cta.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold lg:text-4xl">{copy.cta.heading}</h2>
        <p className="mt-3 text-white/70 max-w-2xl mx-auto">{copy.cta.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="/contact" className="rounded-lg bg-accent px-8 py-4 text-sm font-bold text-white shadow-card hover:bg-accent-dark transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
            {copy.buttonText}
          </a>
          <a href={contact.phoneTelLink} className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-8 py-4 text-sm font-bold text-white hover:bg-white/10 transition-colors">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            {contact.phone}
          </a>
        </div>
      </div>
    </motion.section>
  );
}
