import { Link } from 'react-router-dom';
import useReveal from '../components/useReveal';
import { works } from '../data/works';
import { usePosts } from '../hooks/usePosts';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function Blog() {
  const { posts, loading, error } = usePosts();

  if (loading) {
    return <div className="pt-32 px-20 text-stone-muted">Loading...</div>;
  }

  if (error) {
    return <div className="pt-32 px-20 text-stone-muted">Error loading posts: {error}</div>;
  }

  const writings = posts
    .filter(p => p.title && p.date)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!writings.length) {
    return <div className="pt-32 px-20 text-stone-muted">No posts found.</div>;
  }

  const featured = writings[0];
  const rest = writings.slice(1);

  return (
    <div className="pt-16">

      {/* Header */}
      <div className="px-10 md:px-16 lg:px-20 py-20 border-b border-cream-400/60 grid grid-cols-1 md:grid-cols-2 gap-12">
        <Reveal>
          <p className="label mb-6">Blog</p>
          <h1 className="font-serif text-5xl md:text-6xl font-normal text-ink leading-tight">
            Blogs<br />
          </h1>
        </Reveal>
        <Reveal delay={150} className="flex items-end">
          <p className="font-sans text-base text-stone-warm leading-relaxed">
            Writing about making — the decisions, the failures, the moments when something
            stops being a prototype and starts being a piece. Mostly about the installations,
            sometimes just about ideas.
          </p>
        </Reveal>
      </div>

      {/* Featured post */}
      <Link to={`/blog/${featured.id || featured.slug}`}
        className="group block grid grid-cols-1 md:grid-cols-2 border-b border-cream-400/60 hover:bg-cream-200/30 transition-colors duration-200">
        <div className="bg-cream-200 flex items-center justify-center p-16 border-b md:border-b-0 md:border-r border-cream-400/60 min-h-64">
          <BlogGraphic id={featured.workId} />
        </div>
        <div className="flex flex-col justify-end px-10 md:px-16 py-16">
          <Reveal>
            <span className="label text-stone-muted mb-3 block">Featured</span>
            <div className="flex gap-2 flex-wrap mb-5">
              {featured.tags.map(t => (
                <span key={t} className="label px-2 py-0.5 border border-cream-400/60 text-stone-muted">{t}</span>
              ))}
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink font-normal leading-tight mb-3 group-hover:opacity-70 transition-opacity">
              {featured.title}
            </h2>
            <p className="font-sans text-sm text-stone-warm mb-1">{featured.subtitle}</p>
            <p className="font-sans text-sm text-stone-warm leading-relaxed mb-6 max-w-sm">{featured.excerpt}</p>
            <div className="flex gap-6 items-center">
              <span className="label border-b border-ink text-ink pb-0.5">Read essay →</span>
              <span className="label text-stone-muted">{featured.readTime} read · {featured.date}</span>
            </div>
          </Reveal>
        </div>
      </Link>

      {/* Rest of posts */}
      <div className="divide-y divide-cream-400/60">
        {rest.map((post, i) => {
          const workId = post.workId;
          const linkedInstallation = workId ? works.find(w => w.id === workId) : null;
          return (
            <Reveal key={post.id || post.slug} delay={i * 60}>
              <Link to={`/blog/${post.id || post.slug}`}
                className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-12 px-10 md:px-16 lg:px-20 py-10 hover:bg-cream-200/40 transition-colors duration-200">
                <span className="font-mono text-[11px] text-stone-muted w-28 flex-shrink-0 pt-1">{post.date}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-2xl text-ink font-normal mb-1 group-hover:opacity-70 transition-opacity leading-snug">
                    {post.title}
                  </h3>
                  <p className="font-sans text-sm text-stone-muted mb-3 italic">{post.subtitle}</p>
                  <p className="font-sans text-sm text-stone-warm leading-relaxed mb-4 max-w-xl">{post.excerpt}</p>
                  <div className="flex gap-2 flex-wrap">
                    {post.tags.map(t => (
                      <span key={t} className="label px-2 py-0.5 border border-cream-400/60 text-stone-muted">{t}</span>
                    ))}
                  </div>
                  {linkedInstallation && (
                    <p className="font-sans text-xs text-stone-muted mt-3">
                      Related work: <span className="text-ink">{linkedInstallation.title}</span>
                    </p>
                  )}
                </div>
                <span className="label text-stone-muted flex-shrink-0 hidden md:block pt-1">{post.readTime} read</span>
              </Link>
            </Reveal>
          );
        })}
      </div>

    </div>
  );
}

function BlogGraphic({ id }) {
  const stroke = '#C8C4BC';
  const accent = '#1A1A1A';

  return (
    <svg viewBox="0 0 220 180" className="w-48 h-auto" aria-hidden="true">
      {/* open book / page metaphor */}
      <line x1="110" y1="20" x2="110" y2="160" stroke={stroke} strokeWidth="0.5" />
      {/* left page lines */}
      {[40,55,70,85,100,115,130].map((y,i) => (
        <line key={`l${i}`} x1="20" y1={y} x2={95 - (i % 3)*8} y2={y} stroke={stroke} strokeWidth="0.4" opacity={0.6 + i*0.05} />
      ))}
      {/* right page lines */}
      {[40,55,70,85,100,115,130].map((y,i) => (
        <line key={`r${i}`} x1="125" y1={y} x2={200 - (i % 2)*12} y2={y} stroke={stroke} strokeWidth="0.4" opacity={0.6 + i*0.05} />
      ))}
      {/* accent mark */}
      <rect x="20" y="35" width="28" height="1.5" fill={accent} opacity="0.7" />
    </svg>
  );
}
