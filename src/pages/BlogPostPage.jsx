import { useParams } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Navbar } from '../components/Navbar';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';
import { brandDNA } from '../config/brand-dna';

export function BlogPostPage() {
  const { slug } = useParams();
  const post = brandDNA.blog_posts?.find((p) => p.slug === slug);
  if (!post) return <div className="py-20 text-center text-silver">Post not found.</div>;
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <article className="mx-auto max-w-3xl px-4 py-section-gap">
          <h1 className="font-heading text-3xl font-bold text-ink lg:text-4xl">{post.title}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-silver">
            <span>{post.date}</span>
            {post.category && <><span>|</span><span>{post.category}</span></>}
          </div>
          {post.cover && <img src={post.cover} alt={post.title} className="mt-6 w-full rounded-xl aspect-[16/9] object-cover" />}
          <div className="mt-8 prose prose-slate max-w-none">
            {post.body ? <div dangerouslySetInnerHTML={{ __html: post.body }} /> : <p>{post.excerpt}</p>}
          </div>
        </article>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
