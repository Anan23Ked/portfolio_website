import { useParams, Link } from 'react-router-dom';
import InstallationGraphic from '../components/InstallationGraphic';
import useReveal from '../components/useReveal';
import { installations, writing } from '../data/content';
import { usePosts } from '../hooks/usePosts';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function InstallationDetail() {
  const { id } = useParams();
  const { posts } = usePosts();
  const installation = installations.find(i => i.id === id);
  if (!installation) return <div className="pt-32 px-20 text-stone-muted">Not found.</div>;

  const relatedPost = posts.find(p => p.id === installation.writingId);
  const otherInstallations = installations.filter(i => i.id !== id).slice(0, 2);

  return (
    <div className="pt-16 bg-ink min-h-screen">

      {/* Back */}
      <div className="px-10 md:px-16 lg:px-20 py-6 border-b border-ink-soft">
        <Link to="/works" className="label text-stone-warm hover:text-cream-200 transition-colors">
          ← All Works
        </Link>
      </div>

      {/* Hero graphic */}
      <div className="border-b border-ink-soft" style={{ minHeight: '55vh' }}>
        <InstallationGraphic id={installation.id} dark={true} className="w-full h-full" style={{ minHeight: '55vh' }} />
      </div>

      {/* Title block */}
      <div className="px-10 md:px-16 lg:px-20 py-16 border-b border-ink-soft grid grid-cols-1 md:grid-cols-2 gap-12">
        <Reveal>
          <span className="font-mono text-[10px] text-stone-warm tracking-widest2 block mb-6">{installation.num}</span>
          <h1 className="font-serif text-4xl md:text-5xl text-cream-200 font-normal leading-tight mb-4">
            {installation.title}
          </h1>
          <p className="label text-stone-warm">{installation.year} · {installation.location}</p>
        </Reveal>
        <Reveal delay={120} className="flex items-end">
          <p className="font-sans text-base text-stone-dark leading-relaxed">
            {installation.description}
          </p>
        </Reveal>
      </div>

      {/* Metadata grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-ink-soft divide-x divide-ink-soft">
        {[
          { label: 'Sensors', value: installation.sensors.join(', ') },
          { label: 'Output', value: installation.output },
          { label: 'Duration', value: installation.duration },
          { label: 'Status', value: installation.status },
        ].map(({ label, value }) => (
          <div key={label} className="px-8 py-8">
            <p className="label text-stone-warm mb-2">{label}</p>
            <p className="font-sans text-sm text-cream-300 leading-relaxed">{value}</p>
          </div>
        ))}
      </div>

      {/* Long description */}
      <div className="px-10 md:px-16 lg:px-20 py-16 border-b border-ink-soft max-w-2xl">
        <Reveal>
          <p className="label text-stone-warm mb-8">About the work</p>
          <p className="font-sans text-base text-cream-300 leading-relaxed">
            {installation.longDescription}
          </p>
        </Reveal>
      </div>

      {/* Tags */}
      <div className="px-10 md:px-16 lg:px-20 py-8 border-b border-ink-soft flex gap-3 flex-wrap">
        {installation.tags.map(t => (
          <span key={t} className="label px-3 py-1 border border-ink-soft text-stone-warm">{t}</span>
        ))}
      </div>

      {/* Related writing */}
      {relatedPost && (
        <div className="border-b border-ink-soft">
          <div className="px-10 md:px-16 lg:px-20 py-5 border-b border-ink-soft">
            <span className="label text-stone-warm">Related writing</span>
          </div>
          <Link to={`/writing/${relatedPost.id}`}
            className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-12 px-10 md:px-16 lg:px-20 py-10 hover:bg-ink-soft transition-colors duration-200">
            <div className="flex-1">
              <h3 className="font-serif text-2xl text-cream-200 font-normal mb-2 group-hover:opacity-70 transition-opacity">
                {relatedPost.title}
              </h3>
              <p className="font-sans text-sm text-stone-warm leading-relaxed max-w-lg">{relatedPost.excerpt}</p>
            </div>
            <span className="label text-stone-warm flex-shrink-0">Read essay →</span>
          </Link>
        </div>
      )}

      {/* Other installations */}
      <div className="border-t border-ink-soft">
        <div className="px-10 md:px-16 lg:px-20 py-5 border-b border-ink-soft">
          <span className="label text-stone-warm">Other Works</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink-soft">
          {otherInstallations.map(inst => (
            <Link key={inst.id} to={`/works/${inst.id}`}
              className="group p-10 flex flex-col gap-4 hover:bg-ink-soft transition-colors duration-200">
              <div className="aspect-[16/9] overflow-hidden">
                <InstallationGraphic id={inst.id} dark={true} />
              </div>
              <div>
                <span className="font-mono text-[9px] text-stone-warm tracking-widest2 block mb-2">{inst.num}</span>
                <h3 className="font-serif text-xl text-cream-200 font-normal">{inst.title}</h3>
                <p className="label text-stone-warm mt-1">{inst.year}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
