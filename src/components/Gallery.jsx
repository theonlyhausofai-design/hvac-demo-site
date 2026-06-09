import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Gallery() {
  const { copy, previous_projects } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-neutral">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.gallery.label}</span>
        <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.gallery.heading}</h2>
        <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.gallery.body}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previous_projects.map((p, i) => (
            <div key={i} className="group overflow-hidden rounded-xl shadow-card">
              <img src={`/work/${p.filename}`} alt={p.alt} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
              {p.caption && <p className="p-3 text-sm text-ink bg-white">{p.caption}</p>}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
