import { useState } from 'react';
import useReveal from '../components/useReveal';
import { Link } from 'react-router-dom';
import { processSketches, installations } from '../data/content';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function Process() {
  return (
    <div className="pt-16">

      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-cream-400/60">
        <div className="px-10 md:px-16 lg:px-20 py-20 border-b md:border-b-0 md:border-r border-cream-400/60">
          <Reveal>
            <p className="label mb-6">Process</p>
            <h1 className="font-serif text-5xl md:text-6xl font-normal text-ink leading-tight mb-6">
              The work<br /><em>before the work.</em>
            </h1>
            <p className="font-sans text-base text-stone-warm leading-relaxed max-w-sm">
              Sketches, wiring diagrams, algorithm notes, material tests —
              the thinking that happens before anything is built.
            </p>
          </Reveal>
        </div>
        <div className="bg-cream-200 px-10 md:px-16 py-20 flex items-center justify-center">
          <NotebookGraphic />
        </div>
      </div>

      {/* Note about documentation */}
      <div className="px-10 md:px-16 lg:px-20 py-6 border-b border-cream-400/60 bg-cream-200/40">
        <p className="font-sans text-sm text-stone-warm italic">
          All sketches are working documents — made to solve a problem, not to be finished.
          Photographs coming as I scan more of my notebooks.
        </p>
      </div>

      {/* Sketches grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-l border-t border-cream-400/60">
        {processSketches.map((sketch, i) => (
          <SketchCard key={sketch.id} sketch={sketch} index={i} />
        ))}
      </div>

    </div>
  );
}

function SketchCard({ sketch, index }) {
  const ref = useReveal();
  const linkedInstallation = sketch.installationId
    ? installations.find(i => i.id === sketch.installationId)
    : null;

  return (
    <article ref={ref} className="reveal border-b border-r border-cream-400/60 group hover:bg-cream-200/30 transition-colors duration-200">
      {/* Process sketch image */}
      <div className="aspect-[4/3] overflow-hidden bg-cream-200/60">
        <SketchImage id={sketch.id} title={sketch.title} />
      </div>
      <div className="p-8">
        <div className="flex items-start justify-between mb-3">
          <p className="font-mono text-[10px] text-stone-muted">{sketch.date}</p>
          <p className="label text-stone-muted">{sketch.medium}</p>
        </div>
        <h3 className="font-serif text-lg text-ink font-normal mb-3 leading-snug">{sketch.title}</h3>
        <p className="font-sans text-sm text-stone-warm leading-relaxed mb-4">{sketch.description}</p>
        {linkedInstallation && (
          <Link to={`/works/${linkedInstallation.id}`}
            className="label text-stone-muted hover:text-ink transition-colors border-b border-cream-400/60 pb-px text-[10px]">
            → {linkedInstallation.title}
          </Link>
        )}
      </div>
    </article>
  );
}

function SketchImage({ id, title }) {
  const [src, setSrc] = useState(`/sketches/${id}.png`);
  const fallback = `/sketches/${id}.tiff`;

  return (
    <img
      src={src}
      alt={title}
      className="w-full h-full object-cover"
      loading="lazy"
      onError={() => setSrc(fallback)}
    />
  );
}

function NotebookGraphic() {
  return (
    <svg viewBox="0 0 280 220" className="w-64 h-auto" aria-hidden="true">
      {/* notebook */}
      <rect x="40" y="20" width="200" height="180" rx="1" fill="#EDE9E3" stroke="#C8C4BC" strokeWidth="0.5" />
      {/* spine */}
      <rect x="40" y="20" width="16" height="180" fill="#C8C4BC" />
      {/* binding dots */}
      {[40,60,80,100,120,140,160].map(y => (
        <circle key={y} cx="48" cy={y} r="2" fill="#A8A49C" />
      ))}
      {/* graph paper lines */}
      {Array.from({length:9}).map((_,i) => (
        <line key={`h${i}`} x1="64" y1={45 + i*16} x2="232" y2={45 + i*16} stroke="#D8D4CC" strokeWidth="0.3" />
      ))}
      {Array.from({length:11}).map((_,i) => (
        <line key={`v${i}`} x1={64 + i*16} y1="29" x2={64 + i*16} y2="192" stroke="#D8D4CC" strokeWidth="0.3" />
      ))}
      {/* sketch marks */}
      <circle cx="120" cy="85" r="12" fill="none" stroke="#8A8880" strokeWidth="0.8" />
      <circle cx="160" cy="85" r="12" fill="none" stroke="#8A8880" strokeWidth="0.8" />
      <line x1="80" y1="120" x2="200" y2="120" stroke="#3A3836" strokeWidth="0.6" />
      <line x1="80" y1="136" x2="175" y2="136" stroke="#3A3836" strokeWidth="0.6" />
      <line x1="80" y1="152" x2="155" y2="152" stroke="#3A3836" strokeWidth="0.6" />
    </svg>
  );
}
