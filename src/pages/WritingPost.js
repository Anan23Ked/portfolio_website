import { useParams, Link } from 'react-router-dom';
import useReveal from '../components/useReveal';
import { installations } from '../data/content';
import { usePost } from '../hooks/usePosts';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function WritingPost() {
  const { id } = useParams();
  const { post, loading, allPosts } = usePost(id);

  if (loading) {
    return <div className="pt-32 px-20 text-stone-muted">Loading...</div>;
  }

  if (!post) {
    return <div className="pt-32 px-20 text-stone-muted">Post not found.</div>;
  }

  const linkedInstallation = installations.find(i => i.id === post.installationId);
  const otherPosts = allPosts.filter(p => p.id !== id && p.slug !== id).slice(0, 2);

  return (
    <div className="pt-16">

      {/* Back */}
      <div className="px-10 md:px-16 lg:px-20 py-6 border-b border-cream-400/60">
        <Link to="/writing" className="label text-stone-muted hover:text-ink transition-colors">
          ← All writing
        </Link>
      </div>

      {/* Post header */}
      <div className="px-10 md:px-16 lg:px-20 py-20 border-b border-cream-400/60 max-w-3xl">
        <Reveal>
          <div className="flex gap-2 flex-wrap mb-8">
            {post.tags.map(t => (
              <span key={t} className="label px-2 py-0.5 border border-cream-400/60 text-stone-muted">{t}</span>
            ))}
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-ink font-normal leading-tight mb-3">
            {post.title}
          </h1>
          <p className="font-serif text-xl text-stone-warm italic mb-8">{post.subtitle}</p>
          <div className="flex gap-6 items-center">
            <span className="font-mono text-[11px] text-stone-muted">{post.date}</span>
            <span className="font-mono text-[11px] text-stone-muted">{post.readTime} read</span>
            {linkedInstallation && (
              <Link to={`/works/${linkedInstallation.id}`}
                className="label text-stone-muted hover:text-ink transition-colors border-b border-cream-400/60 pb-px">
                {linkedInstallation.title} →
              </Link>
            )}
          </div>
        </Reveal>
      </div>

      {/* Body — two column at wide, single below */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] border-b border-cream-400/60">

        {/* Article body */}
        <Reveal className="px-10 md:px-16 lg:px-20 py-16 border-b lg:border-b-0 lg:border-r border-cream-400/60">
          <div className="max-w-xl font-sans text-base text-stone-warm leading-[1.85]">
            <ReactMarkdown
              rehypePlugins={[rehypeRaw]}
              components={{
                h1: ({ children }) => <h1 className="font-serif text-2xl md:text-3xl text-ink font-normal leading-tight mb-6 mt-8">{children}</h1>,
                h2: ({ children }) => <h2 className="font-serif text-xl md:text-2xl text-ink font-normal leading-tight mb-4 mt-8">{children}</h2>,
                h3: ({ children }) => <h3 className="font-serif text-lg md:text-xl text-ink font-normal leading-tight mb-4 mt-6">{children}</h3>,
                p: ({ children }) => <p className="mb-6">{children}</p>,
                img: ({ src, alt, ...props }) => <img src={src} alt={alt} className="w-full h-auto my-6" {...props} />,
                iframe: ({ src, ...props }) => <iframe src={src} className="w-full h-auto my-6" {...props} />,
              }}
            >
              {post.body}
            </ReactMarkdown>
          </div>
        </Reveal>

        {/* Sidebar */}
        <div className="px-10 py-16 flex flex-col gap-10">
          {linkedInstallation && (
            <Reveal>
              <p className="label mb-4">Related work</p>
              <Link to={`/works/${linkedInstallation.id}`}
                className="group block border border-cream-400/60 hover:border-ink transition-colors duration-200">
                <div className="bg-ink aspect-video overflow-hidden">
                  {/* inline mini graphic */}
                  <svg viewBox="0 0 300 200" className="w-full h-full" aria-hidden="true">
                    <rect width="300" height="200" fill="#1A1A1A" />
                    <circle cx="150" cy="100" r="60" fill="none" stroke="#3A3836" strokeWidth="0.5" />
                    <circle cx="150" cy="100" r="35" fill="none" stroke="#3A3836" strokeWidth="0.5" />
                    <path d="M90 100 Q120 75 150 100 Q180 125 210 100" fill="none" stroke="#EDE9E3" strokeWidth="1" />
                  </svg>
                </div>
                <div className="p-4">
                  <p className="label text-stone-muted mb-1">{linkedInstallation.num}</p>
                  <p className="font-serif text-sm text-ink group-hover:opacity-70 transition-opacity">
                    {linkedInstallation.title}
                  </p>
                  <p className="label text-stone-muted mt-1">{linkedInstallation.year}</p>
                </div>
              </Link>
            </Reveal>
          )}

          <Reveal delay={100}>
            <p className="label mb-4">More writing</p>
            <div className="space-y-4">
              {otherPosts.map(p => (
                <Link key={p.id} to={`/writing/${p.id}`}
                  className="group block border-b border-cream-400/60 pb-4 last:border-b-0">
                  <p className="font-serif text-sm text-ink mb-1 group-hover:opacity-70 transition-opacity leading-snug">
                    {p.title}
                  </p>
                  <p className="font-mono text-[10px] text-stone-muted">{p.date} · {p.readTime} read</p>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

    </div>
  );
}
