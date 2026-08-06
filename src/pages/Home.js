import { Link } from 'react-router-dom';
import SensorArt from '../components/SensorArt';
import InstallationGraphic from '../components/InstallationGraphic';
import useReveal from '../components/useReveal';
import { works } from '../data/works';
import { usePosts } from '../hooks/usePosts';
import coverImage from '../data/images/cover.png';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function RevealBlock({ children, className = '', delay = 0 }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Home() {
   const { posts, loading, error } = usePosts();
   const latestPost = posts
  ?.filter(p => p.title && p.date)
  .sort((a, b) => new Date(b.date) - new Date(a.date))[0];
  return (
    <div className="pt-16">

      {/* ── HERO ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[92vh] border-b border-cream-400/60">
        <div className="flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-20 py-16 border-b md:border-b-0 md:border-r border-cream-400/60">
          <Reveal><p className="label mb-6">Artist & Creative Technologist</p></Reveal>
          <Reveal delay={100}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.05] text-ink mb-6">
              On Intuition.<br />
              Impressions of knowledge, feeling<br />
              <em>and emotions.</em>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="font-sans text-base text-stone-warm leading-relaxed max-w-sm mb-10">
              I make sensor driven interractive installations that explore the relationship between people and their environments, often site-specific and designed to
              evolve with time.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex gap-8">
              <Link to="/works" className="label border-b border-ink text-ink pb-0.5 hover:opacity-60 transition-opacity">
                See Works →
              </Link>
              <Link to="/blog" className="label border-b border-stone-muted text-stone-muted pb-0.5 hover:text-ink hover:border-ink transition-colors">
                Read blogs →
              </Link>
            </div>
          </Reveal>
        </div>

        {/* <div className="relative flex items-center justify-center bg-cream-200 min-h-[50vh] md:min-h-0 overflow-hidden">
          <img src={coverImage} alt="Cover image" className="w-full h-full object-cover" />
          <span className="absolute bottom-8 left-8 label text-stone-muted">Sensor field study, 2024</span>
        </div> */}
{/* 
        <div className="relative h-[60vh] overflow-hidden">
  <img
    src={coverImage}
    alt="Cover image"
    className="w-full h-full object-cover"
  />
</div> */}

{/* <img
  src={coverImage}
  alt="Cover image"
  className="w-full h-auto"
/> */}

<img
  src={coverImage}
  alt="Cover image"
  className="w-full h-full object-contain"
/>
      </section>

      {/* ── INSTALLATIONS ── */}
      <section className="border-b border-cream-400/60 bg-transparent">
        <div className="px-6 sm:px-10 md:px-16 lg:px-20 py-5 border-b border-cream-400/60 flex items-center justify-between">
          <span className="label text-stone-dark">Works</span>
          <Link to="/works" className="label text-ink hover:text-stone-warm transition-colors">View all →</Link>
        </div>

        {/* Featured installation */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-cream-400/60">
          <div className="aspect-video md:aspect-auto min-h-64 overflow-hidden border-b md:border-b-0 md:border-r border-cream-400/60">
            <InstallationGraphic id={works[0].id} dark={false} className="w-full h-full" />
          </div>
          <Reveal className="flex flex-col justify-end p-6 sm:p-10 md:p-16">
            <span className="font-mono text-[10px] text-stone-dark tracking-widest2 block mb-8">{works[0].num}</span>
            <div className="flex gap-2 flex-wrap mb-5">
              {works[0].tags.map(t => (
                <span key={t} className="label px-2 py-0.5 border border-cream-400/60 text-stone-dark">{t}</span>
              ))}
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink font-normal leading-tight mb-4">
              {works[0].title}
            </h2>
            <p className="font-sans text-sm text-stone-dark leading-relaxed mb-6 max-w-sm">
              {works[0].description}
            </p>
            <div className="flex gap-6 items-center flex-wrap">
              {(works[0].blogId || works[0].writingId) && (
                <Link to={`/blog/${works[0].blogId || works[0].writingId}`}
                  className="label text-stone-dark hover:text-stone-warm transition-colors">
                  Read Blog →
                </Link>
              )}
            </div>
          </Reveal>
        </div>

        {/* Remaining installations */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-3">
          {works.slice(2, 5).map((work, i) => (
            <Link key={work.id} to={`/works/${work.id}`}
              className={`group border-r border-cream-400/60 p-6 sm:p-8 flex flex-col gap-4 hover:bg-cream-200/50 transition-colors duration-200 ${i === 2 ? 'border-r-0' : ''}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <InstallationGraphic id={work.id} dark={false} />
              </div>
              <div>
                <span className="font-mono text-[9px] text-stone-dark tracking-widest2 block mb-2">{work.num}</span>
                <h3 className="font-serif text-lg text-ink font-normal leading-tight mb-1">{work.title}</h3>
                <p className="label text-stone-dark">{work.year} · {work.location.split(',')[0]}</p>
              </div>
            </Link>
          ))}
        </div> */}
      </section>

<section className="border-b border-cream-400/60 py-20">
  <div className="max-w-6xl mx-auto px-8">

    {/* Header */}
    <div className="flex justify-between items-center mb-16">
      <p className="label">Latest Writing</p>

      <Link
        to="/blog"
        className="label hover:opacity-60 transition-opacity"
      >
        View all →
      </Link>
    </div>

    {latestPost && (
      <div className="grid md:grid-cols-[280px_1fr] gap-16 items-start">

        {/* Left */}
        <Link
          to={`/blog/${latestPost.id || latestPost.slug}`}
          className="group"
        >
          <div className="aspect-square border border-cream-400/60 bg-cream-200 flex items-center justify-center">
            
          </div>

          <h3 className="font-serif text-2xl mt-6 group-hover:opacity-70 transition-opacity">
            {latestPost.title}
          </h3>
        </Link>

        {/* Right */}
        <div className="max-w-lg">

          <p className="font-sans text-stone-warm leading-relaxed mb-8">
            {latestPost.excerpt}
          </p>

          <div className="flex items-center gap-6 mb-6 flex-wrap">
            {latestPost.tags.map(tag => (
              <span
                key={tag}
                className="label border border-cream-400/60 px-2 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={`/blog/${latestPost.id || latestPost.slug}`}
            className="label border-b border-ink pb-0.5"
          >
            Read article →
          </Link>

          <p className="label mt-5 text-stone-muted">
            {latestPost.readTime} · {latestPost.date}
          </p>

        </div>

      </div>
    )}

  </div>
</section>


      {/* ── ABOUT / DISCIPLINES TEASER ── */}
       <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="px-10 md:px-16 lg:px-20 py-20 ">
          <RevealBlock>
            <p className="label mb-6">About</p>
            <blockquote className="font-serif text-xl md:text-2xl text-ink leading-relaxed font-normal">
              "I think of every project as a conversation between a system and its environment —
              whether that system is code, sensors, or pigment on paper."
            </blockquote>
            <div className="mt-10">
              <Link to="/about" className="label text-ink pb-0.5 hover:opacity-60 transition-opacity">
                More about me →
              </Link>
            </div>
          </RevealBlock>
        </div>
        <div className="px-10 md:px-16 lg:px-20 py-20 ">
          <RevealBlock>
            <p className="label mb-6">Disciplines</p>
            <ul className="divide-y divide-cream-400/60">
              {[
                ['Interactive Installation', '2026 – current'],
                ['Sensor Systems Design', '2025 – current'],
                ['Creative Research', '2024 – current'],
                ['Software Development for Hardware ecosystems', '2023 – 2025'],
                ['Software Engineering', '2019 – 2023'],

              ].map(([skill, yr]) => (
                <li key={skill} className="flex items-center justify-between py-3">
                  <span className="font-sans text-sm text-ink">{skill}</span>
                  <span className="label text-stone-muted">{yr}</span>
                </li>
              ))}
            </ul>
          </RevealBlock>
        </div>
      </section>


    </div>
  );
}

function ProcessSketchPreview() {
  return (
    <svg viewBox="0 0 340 260" className="w-full max-w-xs" aria-hidden="true">
      {Array.from({length: 17}).map((_,i) => (
        <line key={`v${i}`} x1={20 + i*20} y1={20} x2={20 + i*20} y2={240} stroke="#C8C4BC" strokeWidth="0.3" />
      ))}
      {Array.from({length: 12}).map((_,i) => (
        <line key={`h${i}`} x1={20} y1={20 + i*20} x2={340} y2={20 + i*20} stroke="#C8C4BC" strokeWidth="0.3" />
      ))}
      <rect x="40" y="40" width="260" height="180" fill="none" stroke="#8A8880" strokeWidth="0.8" />
      <circle cx="80" cy="80" r="8" fill="none" stroke="#1A1A1A" strokeWidth="0.8" />
      <circle cx="80" cy="80" r="20" fill="none" stroke="#8A8880" strokeWidth="0.4" strokeDasharray="2,3" />
      <circle cx="260" cy="80" r="8" fill="none" stroke="#1A1A1A" strokeWidth="0.8" />
      <circle cx="260" cy="80" r="20" fill="none" stroke="#8A8880" strokeWidth="0.4" strokeDasharray="2,3" />
      <circle cx="80" cy="180" r="8" fill="none" stroke="#1A1A1A" strokeWidth="0.8" />
      <circle cx="260" cy="180" r="8" fill="none" stroke="#1A1A1A" strokeWidth="0.8" />
      <circle cx="170" cy="130" r="8" fill="none" stroke="#1A1A1A" strokeWidth="0.8" />
      <line x1="98" y1="80" x2="242" y2="80" stroke="#8A8880" strokeWidth="0.4" />
      <line x1="80" y1="98" x2="80" y2="162" stroke="#8A8880" strokeWidth="0.4" />
      <text x="110" y="76" fontSize="7" fill="#8A8880" fontFamily="DM Mono" opacity="0.8">overlap zone</text>
      <text x="44" y="232" fontSize="7" fill="#8A8880" fontFamily="DM Mono" opacity="0.6">pir sensor placement — breath of the room, jan 2024</text>
    </svg>
  );
}
