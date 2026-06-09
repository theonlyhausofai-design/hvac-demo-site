import { Link } from 'react-router-dom';
import { brandDNA } from '../config/brand-dna';
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from './motion';

export function Blog() {
  const { copy, blog_posts } = brandDNA;
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="py-section-gap lg:py-section-gap-lg bg-white" id="blog">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">{copy.blog.label}</span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-ink lg:text-4xl">{copy.blog.heading}</h2>
          <p className="mt-3 text-silver max-w-2xl mx-auto">{copy.blog.body}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blog_posts.slice(0, 6).map((post, i) => (
            <article key={i} className="group rounded-xl border border-neutral-dim overflow-hidden hover:shadow-card-lg transition-shadow">
              {post.cover && <img src={post.cover} alt={post.title} className="w-full aspect-[16/9] object-cover" loading="lazy" />}
              <div className="p-card-pad">
                <div className="flex items-center gap-2 text-xs text-silver">
                  <span>{post.date}</span>
                  {post.category && <><span aria-hidden="true">|</span><span>{post.category}</span></>}
                  {post.readTime && <><span aria-hidden="true">|</span><span>{post.readTime}</span></>}
                </div>
                <h3 className="mt-2 font-heading text-base font-bold text-ink group-hover:text-accent transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                {post.excerpt && <p className="mt-2 text-sm text-silver line-clamp-2">{post.excerpt}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
