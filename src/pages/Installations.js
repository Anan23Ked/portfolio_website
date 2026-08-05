import { Link } from 'react-router-dom';
import InstallationGraphic from '../components/InstallationGraphic';
import useReveal from '../components/useReveal';
import { works } from '../data/works';
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function Installations() {
  // Filter to show only installations/works (those with an id field)
  const installations = works.filter(w => w.id && w.id.trim() !== '');

  return (
    <div className="pt-16 bg-cream-100 min-h-screen">

      {/* Header */}
      <div className="px-10 md:px-16 lg:px-20 py-20 border-b border-cream-400/60 grid grid-cols-1 md:grid-cols-2 gap-12">
        <Reveal>
          <p className="label text-stone-muted mb-6">Works</p>
          <h1 className="font-serif text-5xl md:text-6xl font-normal text-ink leading-tight">
            Sensor-driven<br /><em>Environments</em>
          </h1>
        </Reveal>
        <Reveal delay={150} className="flex items-end">
          <p className="font-sans text-base text-stone-warm leading-relaxed">
            Works built around capturing data from the surrounding - unaltered and raw.
            Outputs are physical, tangible: visualizing the integration of simpler things weaved into an interconnected system.
            Scluptures you can touch, experience embodied movement and interact with it at free will. 
          </p>
        </Reveal>
      </div>

      {/* Installations list */}
      <div className="divide-y divide-cream-400/60">
        {installations.map((inst, i) => (
          <InstallationRow key={inst.id} works={inst} index={i} />
        ))}
      </div>

      {/* How it works */}
      <div className="border-t border-cream-400/60 px-10 md:px-16 lg:px-20 py-20">
        <Reveal><p className="label text-stone-muted mb-12">How each work is made</p></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cream-50 border border-cream-400/60">
          {[
            { step: '01', title: 'Sense', body: 'Gather data from spaces and body- from things and people, from product and processes.' },
            { step: '02', title: 'Communicate', body: 'Raw sensor data is mapped in real time to visual, sonic, or structural parameters through custom algorithms.' },
            { step: '03', title: 'Deploy', body: 'Something tangible — a device, interactive works, controllable product.' },
          ].map(({ step, title, body }) => (
            <Reveal key={step}>
              <div className="bg-cream-100 p-10 h-full">
                <span className="font-mono text-[10px] text-stone-muted tracking-widest2 block mb-8">{step}</span>
                <h3 className="font-serif text-2xl text-ink font-normal mb-4">{title}</h3>
                <p className="font-sans text-sm text-stone-warm leading-relaxed">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Commission CTA */}
      <div className="border-t border-cream-400/60 px-10 md:px-16 lg:px-20 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p className="font-serif text-2xl text-ink font-normal">Interested in commissioning a work?</p>
        <a href="mailto:kedlayaananya@gmail.com"
          className="label border border-stone-muted text-stone-warm px-6 py-3 hover:bg-cream-50 transition-colors">
          Get in touch →
        </a>
      </div>
    </div>
  );
}

function InstallationRow({ works, index }) {
  const ref = useReveal();
  const reversed = index % 2 !== 0;

  return (
    <div ref={ref} className="reveal grid grid-cols-1 md:grid-cols-2">
      {/* Graphic */}
      <div className={`min-h-72 md:min-h-96 overflow-hidden border-b md:border-b-0 ${reversed ? 'md:order-last md:border-l' : 'md:border-r'} border-cream-400/60`}>
        <InstallationGraphic id={works.id} dark={true} className="w-full h-full" />
      </div>

      {/* Info */}
      <div className="flex flex-col justify-between p-10 md:p-16">
        <div>
          <div className="flex items-start justify-between mb-8">
            <span className="font-mono text-[10px] text-stone-muted tracking-widest2">{works.num}</span>
            {works.status && (
              <span className={`label px-2 py-0.5 border text-[9px] ${works.status === 'Exhibited' ? 'border-stone-muted text-stone-muted' : 'border-stone-muted text-stone-muted'}`}>
                {works.status}
              </span>
            )}
          </div>
          <div className="flex gap-2 flex-wrap mb-5">
            {works.tags.map(t => (
              <span key={t} className="label px-2 py-0.5 border border-cream-400/60 text-stone-muted">{t}</span>
            ))}
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-ink font-normal leading-tight mb-4">
            {works.title}
          </h2>
          <p className="font-sans text-sm text-stone-warm leading-relaxed mb-6">
            {works.description}
          </p>
          {(works.location || works.output || works.technology || works.duration) && (
            <div className="grid grid-cols-2 gap-4 border-t border-cream-400/60 pt-6 mb-8">
              {works.location && (
                <div>
                  <p className="label text-stone-muted mb-1">Location</p>
                  <p className="font-sans text-xs text-stone-warm">{works.location}</p>
                </div>
              )}
              {works.output && (
                <div>
                  <p className="label text-stone-muted mb-1">Output</p>
                  <p className="font-sans text-xs text-stone-warm">{works.output}</p>
                </div>
              )}
              {works.technology && works.technology.length > 0 && (
                <div>
                  <p className="label text-stone-muted mb-1">Technology</p>
                  <p className="font-sans text-xs text-stone-warm">{works.technology.join(', ')}</p>
                </div>
              )}
              {works.duration && (
                <div>
                  <p className="label text-stone-muted mb-1">Duration</p>
                  <p className="font-sans text-xs text-stone-warm">{works.duration}</p>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="flex gap-6 flex-wrap">
          <Link to={`/works/${works.id}`}
            className="label border-b border-stone-muted text-stone-warm pb-0.5 hover:text-ink transition-colors">
            Full documentation →
          </Link>
          {(works.blogId || works.writingId) && (
            <Link to={`/blog/${works.blogId || works.writingId}`}
              className="label text-stone-muted hover:text-ink transition-colors">
              Read Blog →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
