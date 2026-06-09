import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportOnce, useCountUp } from './motion';

export function Reviews() {
  const { copy, reviews } = brandDNA;
  const { count: animatedCount, ref: countRef } = useCountUp(reviews.totalReviewCount);
  return (
    <motion.section className="py-section-gap lg:py-section-gap-lg bg-white" id="reviews" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.reviews.label}</span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.reviews.heading}</h2>
          <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.reviews.body}</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex text-accent">{Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            ))}</div>
            <span className="text-lg font-bold text-ink tabular-nums">{reviews.rating}</span>
            <span ref={countRef} className="text-sm text-silver">({animatedCount}+ reviews)</span>
          </div>
        </div>
        <motion.div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          {reviews.items?.slice(0, 6).map((r, i) => (
            <motion.article key={i} variants={staggerItem} className="rounded-xl border border-neutral-dim bg-neutral p-card-pad">
              <div className="flex text-accent mb-2">{Array.from({ length: r.rating || 5 }).map((_, j) => (
                <svg key={j} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}</div>
              <p className="text-sm text-ink leading-relaxed">{r.text}</p>
              <p className="mt-3 text-xs font-semibold text-silver">{r.author || r.name} - {r.source}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
