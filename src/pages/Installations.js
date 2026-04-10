import { Link } from 'react-router-dom';
import InstallationGraphic from '../components/InstallationGraphic';
import useReveal from '../components/useReveal';
import { installations } from '../data/content';

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export default function Installations() {
  return (
    <div className="pt-16 bg-ink min-h-screen">

      {/* Header */}
      <div className="px-10 md:px-16 lg:px-20 py-20 border-b border-ink-soft grid grid-cols-1 md:grid-cols-2 gap-12">
        <Reveal>
          <p className="label text-stone-warm mb-6">Works</p>
          <h1 className="font-serif text-5xl md:text-6xl font-normal text-cream-200 leading-tight">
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
      <div className="divide-y divide-ink-soft">
        {installations.map((inst, i) => (
          <InstallationRow key={inst.id} installation={inst} index={i} />
        ))}
      </div>

      {/* How it works */}
      <div className="border-t border-ink-soft px-10 md:px-16 lg:px-20 py-20">
        <Reveal><p className="label text-stone-warm mb-12">How each work is made</p></Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-soft border border-ink-soft">
          {[
            { step: '01', title: 'Sense', body: 'Sensors (PIR, ultrasonic, pressure, microphone arrays) listen to the space and its visitors continuously.' },
            { step: '02', title: 'Process', body: 'Raw sensor data is mapped in real time to visual, sonic, or structural parameters through custom algorithms.' },
            { step: '03', title: 'Output', body: 'Something physical results — a plotter print, an audio composition, a drawing — that persists beyond the installation.' },
          ].map(({ step, title, body }) => (
            <Reveal key={step}>
              <div className="bg-ink p-10 h-full">
                <span className="font-mono text-[10px] text-stone-warm tracking-widest2 block mb-8">{step}</span>
                <h3 className="font-serif text-2xl text-cream-200 font-normal mb-4">{title}</h3>
                <p className="font-sans text-sm text-cream-300 leading-relaxed">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Commission CTA */}
      <div className="border-t border-ink-soft px-10 md:px-16 lg:px-20 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <p className="font-serif text-2xl text-cream-200 font-normal">Interested in commissioning a work?</p>
        <a href="mailto:hello@ananyakedlaya.com"
          className="label border border-cream-400/30 text-cream-300 px-6 py-3 hover:bg-ink-soft transition-colors">
          Get in touch →
        </a>
      </div>
    </div>
  );
}

function InstallationRow({ installation, index }) {
  const ref = useReveal();
  const reversed = index % 2 !== 0;

  return (
    <div ref={ref} className="reveal grid grid-cols-1 md:grid-cols-2">
      {/* Graphic */}
      <div className={`min-h-72 md:min-h-96 overflow-hidden border-b md:border-b-0 ${reversed ? 'md:order-last md:border-l' : 'md:border-r'} border-ink-soft`}>
        <InstallationGraphic id={installation.id} dark={true} className="w-full h-full" />
      </div>

      {/* Info */}
      <div className="flex flex-col justify-between p-10 md:p-16">
        <div>
          <div className="flex items-start justify-between mb-8">
            <span className="font-mono text-[10px] text-stone-warm tracking-widest2">{installation.num}</span>
            <span className={`label px-2 py-0.5 border text-[9px] ${installation.status === 'Exhibited' ? 'border-cream-400/20 text-cream-400/60' : 'border-stone-dark text-stone-warm'}`}>
              {installation.status}
            </span>
          </div>
          <div className="flex gap-2 flex-wrap mb-5">
            {installation.tags.map(t => (
              <span key={t} className="label px-2 py-0.5 border border-ink-soft text-stone-warm">{t}</span>
            ))}
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-cream-200 font-normal leading-tight mb-4">
            {installation.title}
          </h2>
          <p className="font-sans text-sm text-cream-300 leading-relaxed mb-6">
            {installation.description}
          </p>
          <div className="grid grid-cols-2 gap-4 border-t border-ink-soft pt-6 mb-8">
            <div>
              <p className="label text-stone-warm mb-1">Location</p>
              <p className="font-sans text-xs text-cream-300">{installation.location}</p>
            </div>
            <div>
              <p className="label text-stone-warm mb-1">Output</p>
              <p className="font-sans text-xs text-cream-300">{installation.output}</p>
            </div>
            <div>
              <p className="label text-stone-warm mb-1">Sensors</p>
              <p className="font-sans text-xs text-cream-300">{installation.sensors.join(', ')}</p>
            </div>
            <div>
              <p className="label text-stone-warm mb-1">Duration</p>
              <p className="font-sans text-xs text-cream-300">{installation.duration}</p>
            </div>
          </div>
        </div>
        <div className="flex gap-6 flex-wrap">
          <Link to={`/works/${installation.id}`}
            className="label border-b border-cream-400/40 text-cream-300 pb-0.5 hover:text-cream-100 transition-colors">
            Full documentation →
          </Link>
          {installation.writingId && (
            <Link to={`/writing/${installation.writingId}`}
              className="label text-stone-warm hover:text-cream-200 transition-colors">
              Read essay →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
