import useReveal from '../components/useReveal';
import { CgFileDocument } from "react-icons/cg";


function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const timeline = [
  { year: '2026', title: 'First Institutional Exhibition', body: 'First work to be shown in an institutional context. A kinetic installation that responds to the presence movements and how visitors interact with ratwork through touch. A way to infer visitor behaviour in the context of art.' },
  { year: '2025', title: 'Started a Masters Degree', body: 'Pursuing my masters drgree in Connected Environments at UCL, London. Became quite interested in the intersection of technology and art where electronics meets creative outputs and experiences.' },
  { year: '2023', title: 'Software Development Role', body: 'Worked for almost 2 years in this sector. Scalling up applications, developing interconnected systems and building user interfaces. Gained an interest in how electronics works and how to program them.' },
  { year: '2019', title: 'Started Bachelors Degree in Computer Science', body: 'Started in software and learnt building data infrastructure and software applications — the technical foundation that now underpins the installation work.' },
];

export default function About() {
  return (
    <div className="pt-16">

      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-cream-400/60 min-h-[55vh]">
        <div className="px-10 md:px-16 lg:px-20 py-20 flex flex-col justify-end border-b md:border-b-0 md:border-r border-cream-400/60">
          <Reveal>
            <p className="label mb-6">About</p>
            <h1 className="font-serif text-5xl md:text-6xl font-normal text-ink leading-tight mb-6">
              Ananya<br />Kedlaya
            </h1>
            <p className="font-sans text-base text-stone-warm leading-relaxed max-w-sm mb-8">
              Artist and creative technologist based in London. I make creative works that explore people and their relationship to space, presence, and the physical world around them. My practice is focused on sensor-driven installations that use technology to make artistic and immersive experiences.
            </p>
            <a href="mailto:kedlayaananya@gmail.com"
              className="label border-b border-ink text-ink pb-0.5 hover:opacity-60 transition-opacity w-fit">
              kedlayaananya@gmail.com →
            </a>
            <a href="/Resume_Ananya.pdf" target="_blank" rel="noopener noreferrer"
              className="label border-b border-ink text-ink pb-0.5 hover:opacity-60 transition-opacity w-fit block mt-2">
              <CgFileDocument className="inline mr-1" />Resume →
            </a>
          </Reveal>
        </div>
        <div className="bg-cream-200 relative overflow-hidden flex items-center justify-center p-16 min-h-64">
          <DotPortrait />
          <span className="absolute bottom-8 left-8 label text-stone-muted">London, UK</span>
        </div>
      </div>

      {/* Bio */}
      <div className="px-10 md:px-16 lg:px-20 py-20 border-b border-cream-400/60 max-w-3xl">
        <Reveal>
          <p className="label mb-8">Statement</p>
          <div className="space-y-5 font-sans text-base text-stone-warm leading-relaxed">
            <p>
              My practice is about exploring how technology can be used to create meaningful interactions between people and their environment. A way to create moments of connection and reflection in the spaces we inhabit.
            </p>
            <p>
              I combine software developmennt with hardware programming to enhance user experince of product usage and develop artistic works that merge the physical and digital.

              I'm passionate about art and creativity to innovate products that merge technical boundries
            </p>
            <p>
              I came from software engineering, which shapes how I think about systems.
              I still write code, but the software is in service of the work, not the point of it.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Timeline */}
      <div className="border-b border-cream-400/60">
        <div className="px-10 md:px-16 lg:px-20 py-5 border-b border-cream-400/60">
          <span className="label">Timeline</span>
        </div>
        <div className="divide-y divide-cream-400/60">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 60}>
              <div className="px-10 md:px-16 lg:px-20 py-8 grid grid-cols-1 md:grid-cols-[100px_1fr] gap-4 hover:bg-cream-200/40 transition-colors duration-200">
                <span className="font-mono text-sm text-stone-muted">{item.year}</span>
                <div>
                  <h3 className="font-serif text-lg text-ink font-normal mb-2">{item.title}</h3>
                  <p className="font-sans text-sm text-stone-warm leading-relaxed">{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Skills — minimal, contextual */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-cream-400/60 divide-y md:divide-y-0 md:divide-x divide-cream-400/60">
        {[
          { label: 'Materials', items: ['PIR motion sensors', 'Pressure sensor arrays', 'Ultrasonic sensors', 'Microphone arrays', 'LED matrix', 'Pen plotter'] },
          { label: 'Process', items: ['Sensor data processing', 'Generative algorithms', 'Archival printing', 'Spatial audio', 'Installation design'] },
          { label: 'Background', items: ['Software engineering', 'Distributed systems', 'Python, React, Node', 'Raspberry Pi / Arduino', 'Creative research'] },
        ].map((group, i) => (
          <Reveal key={group.label} delay={i * 80}>
            <div className="px-10 md:px-12 py-12">
              <p className="label mb-6">{group.label}</p>
              <ul className="space-y-2">
                {group.items.map(item => (
                  <li key={item} className="font-sans text-sm text-stone-warm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-cream-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Contact */}
      <div className="px-10 md:px-16 lg:px-20 py-20 bg-cream-200">
        <Reveal className="max-w-xl">
          <p className="label mb-6">Get in touch</p>
          <p className="font-serif text-2xl text-ink font-normal mb-8 leading-relaxed">
            Open to commissions, exhibitions, residencies, and collaboration.
          </p>
          <div className="flex flex-col gap-3">
            <a href="mailto:kedlayaananya@gmail.com" className="label border-b border-ink text-ink pb-0.5 hover:opacity-60 transition-opacity w-fit">
              kedlayaananya@gmail.com →
            </a>
            <a href="https://ananyakedlaya.com" className="label text-stone-muted hover:text-ink transition-colors w-fit">
              ananyakedlaya.com
            </a>
          </div>
        </Reveal>
      </div>

    </div>
  );
}

function DotPortrait() {
  return (
    <svg viewBox="0 0 260 260" className="w-52 h-52" aria-hidden="true">
      {Array.from({ length: 13 }).map((_, row) =>
        Array.from({ length: 13 }).map((_, col) => {
          const x = 14 + col * 19;
          const y = 14 + row * 19;
          const dist = Math.sqrt((col - 6) ** 2 + (row - 6) ** 2);
          const r = Math.max(0.4, 4.5 - dist * 0.38);
          const op = Math.max(0.1, 0.9 - dist * 0.08);
          return <circle key={`${row}-${col}`} cx={x} cy={y} r={r} fill="#C8C4BC" opacity={op} />;
        })
      )}
    </svg>
  );
}
