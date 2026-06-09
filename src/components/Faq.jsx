import { useState } from 'react';
import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Faq() {
  const { copy, faq } = brandDNA;
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-neutral" id="faq">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.faq.label}</span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.faq.heading}</h2>
        </div>
        <dl className="mt-10 flex flex-col gap-3">
          {faq.map((item, i) => (
            <div key={i} className="rounded-xl border border-neutral-dim bg-white overflow-hidden">
              <dt>
                <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-ink hover:text-accent transition-colors" aria-expanded={openIdx === i}>
                  {item.q}
                  <svg className={`h-5 w-5 shrink-0 text-silver transition-transform ${openIdx === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
              </dt>
              {openIdx === i && (
                <dd className="px-5 pb-4 text-sm text-silver leading-relaxed">{item.a}</dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </motion.section>
  );
}
