import { brandDNA } from '../config/brand-dna';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp, viewportOnce } from './motion';

export function Hero() {
  const { copy, contact } = brandDNA;
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  return (
    <section ref={heroRef} className="relative bg-gradient-to-br from-primary-dark to-primary overflow-hidden">
      <motion.div className="absolute inset-0 bg-gradient-to-br from-primary-dark/50 to-primary/30" style={{ y: bgY }} />
      <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24 lg:flex lg:items-center lg:gap-12">
        <motion.div className="lg:w-3/5 text-white" variants={fadeUp} initial="hidden" animate="visible">
          {copy.hero.eyebrow && (
            <span className="inline-block rounded-full bg-accent/20 px-4 py-1 text-xs font-bold uppercase tracking-wider text-accent mb-4">
              {copy.hero.eyebrow}
            </span>
          )}
          <h1 className="font-heading text-4xl font-extrabold leading-tight lg:text-5xl xl:text-6xl">
            {copy.hero.headline}
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-xl">
            {copy.hero.subheadline}
          </p>
          {copy.heroTrustChips?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {copy.heroTrustChips.map((chip, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold text-white">
                  <svg className="h-3.5 w-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  {chip}
                </span>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="/contact" className="rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white shadow-card hover:bg-accent-dark transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
              {copy.buttonText}
            </a>
            <a href={contact.phoneTelLink} className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent transition-colors">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              {contact.phone}
            </a>
          </div>
        </motion.div>
        <motion.div className="mt-10 lg:mt-0 lg:w-2/5" variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
          <div className="rounded-2xl bg-white p-6 shadow-floating">
            <h3 className="text-lg font-heading font-bold text-ink">{copy.formHeader}</h3>
            <p className="mt-1 text-sm text-silver">{copy.formSubtext}</p>
            <form className="mt-4 flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <label className="sr-only" htmlFor="hero-name">Name</label>
              <input id="hero-name" type="text" placeholder="Your Name" className="rounded-lg border border-neutral-dim px-4 py-3 text-sm text-ink focus:border-accent focus:ring-1 focus:ring-accent outline-none" />
              <label className="sr-only" htmlFor="hero-phone">Phone</label>
              <input id="hero-phone" type="tel" placeholder="Phone Number" className="rounded-lg border border-neutral-dim px-4 py-3 text-sm text-ink focus:border-accent focus:ring-1 focus:ring-accent outline-none" />
              <label className="sr-only" htmlFor="hero-service">Service</label>
              <select id="hero-service" className="rounded-lg border border-neutral-dim px-4 py-3 text-sm text-silver focus:border-accent focus:ring-1 focus:ring-accent outline-none">
                <option value="">Service Needed</option>
                <option>AC Repair</option>
                <option>Heating Repair</option>
                <option>System Installation</option>
                <option>Maintenance</option>
                <option>Other</option>
              </select>
              <button type="submit" className="rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-accent-dark transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
                {copy.submitButton}
              </button>
            </form>
            <p className="mt-3 text-xs text-silver text-center">{copy.privacyLine}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
