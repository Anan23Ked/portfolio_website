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
      {/* Graph-paper sketch area */}
      <div className="aspect-[4/3] overflow-hidden bg-cream-200/60">
        <SketchGraphic id={sketch.id} index={index} />
      </div>
      <div className="p-8">
        <div className="flex items-start justify-between mb-3">
          <p className="font-mono text-[10px] text-stone-muted">{sketch.date}</p>
          <p className="label text-stone-muted">{sketch.medium}</p>
        </div>
        <h3 className="font-serif text-lg text-ink font-normal mb-3 leading-snug">{sketch.title}</h3>
        <p className="font-sans text-sm text-stone-warm leading-relaxed mb-4">{sketch.description}</p>
        {linkedInstallation && (
          <Link to={`/installations/${linkedInstallation.id}`}
            className="label text-stone-muted hover:text-ink transition-colors border-b border-cream-400/60 pb-px text-[10px]">
            → {linkedInstallation.title}
          </Link>
        )}
      </div>
    </article>
  );
}

function SketchGraphic({ id, index }) {
  const gridStroke = '#C8C4BC';
  const penStroke = '#3A3836';
  const ink = '#1A1A1A';

  // Graph paper base
  const grid = (
    <>
      {Array.from({length: 20}).map((_,i) => (
        <line key={`v${i}`} x1={10 + i*22} y1={10} x2={10 + i*22} y2={290} stroke={gridStroke} strokeWidth="0.25" />
      ))}
      {Array.from({length: 14}).map((_,i) => (
        <line key={`h${i}`} x1={10} y1={10 + i*22} x2={430} y2={10 + i*22} stroke={gridStroke} strokeWidth="0.25" />
      ))}
    </>
  );

  const sketches = {
    'sensor-mapping-sketch': (
      <svg viewBox="0 0 440 300" className="w-full h-full">
        <rect width="440" height="300" fill="#F7F4EF" />
        {grid}
        <rect x="60" y="50" width="320" height="200" fill="none" stroke={penStroke} strokeWidth="0.9" />
        {[[100,90],[340,90],[100,210],[340,210],[220,150]].map(([cx,cy],i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="7" fill="none" stroke={ink} strokeWidth="0.9" />
            <circle cx={cx} cy={cy} r="18" fill="none" stroke={penStroke} strokeWidth="0.4" strokeDasharray="2,4" />
            <circle cx={cx} cy={cy} r="32" fill="none" stroke={penStroke} strokeWidth="0.3" strokeDasharray="1,5" opacity="0.5" />
          </g>
        ))}
        <line x1="100" y1="90" x2="340" y2="90" stroke={penStroke} strokeWidth="0.4" strokeDasharray="3,3" />
        <line x1="100" y1="90" x2="100" y2="210" stroke={penStroke} strokeWidth="0.4" strokeDasharray="3,3" />
        <text x="125" y="86" fontSize="7" fill={penStroke} fontFamily="DM Mono">detection overlap</text>
        <text x="64" y="276" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.7">pir sensor placement · v2 · jan 2024</text>
      </svg>
    ),
    'grid-logic-sketch': (
      <svg viewBox="0 0 440 300" className="w-full h-full">
        <rect width="440" height="300" fill="#F7F4EF" />
        {grid}
        {/* axes */}
        <line x1="60" y1="250" x2="380" y2="250" stroke={ink} strokeWidth="0.8" />
        <line x1="60" y1="250" x2="60" y2="40" stroke={ink} strokeWidth="0.8" />
        {/* curve */}
        <path d="M60 248 C100 240 160 220 200 180 C240 140 280 80 380 52"
          fill="none" stroke={ink} strokeWidth="1.2" />
        {/* linear comparison */}
        <line x1="60" y1="248" x2="380" y2="52" stroke={penStroke} strokeWidth="0.5" strokeDasharray="4,4" opacity="0.5" />
        {/* labels */}
        <text x="65" y="268" fontSize="7" fill={penStroke} fontFamily="DM Mono">0</text>
        <text x="360" y="268" fontSize="7" fill={penStroke} fontFamily="DM Mono">max distance</text>
        <text x="30" y="248" fontSize="7" fill={penStroke} fontFamily="DM Mono" transform="rotate(-90,30,200)">brightness</text>
        <text x="200" y="130" fontSize="7" fill={ink} fontFamily="DM Mono">curve (use this)</text>
        <text x="240" y="175" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.5">linear (too harsh)</text>
        <text x="64" y="276" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.7">proximity → brightness mapping · dec 2023</text>
      </svg>
    ),
    'contour-algorithm': (
      <svg viewBox="0 0 440 300" className="w-full h-full">
        <rect width="440" height="300" fill="#F7F4EF" />
        {grid}
        {/* topographic lines */}
        {[0,1,2,3,4].map(i => (
          <ellipse key={i} cx={220} cy={150} rx={40 + i*35} ry={20 + i*22}
            fill="none" stroke={ink} strokeWidth={0.5 + (4-i)*0.1} opacity={0.4 + (4-i)*0.12} />
        ))}
        {/* grid overlay */}
        {[3,4,5,6,7].map(col =>
          [3,4,5,6,7].map(row => (
            <rect key={`${col}${row}`} x={80 + col*44} y={60 + row*30}
              width={44} height={30} fill="none" stroke={gridStroke} strokeWidth="0.3" opacity="0.5" />
          ))
        )}
        <text x="240" y="52" fontSize="7" fill={penStroke} fontFamily="DM Mono">marching squares grid</text>
        <line x1="238" y1="54" x2="238" y2="62" stroke={penStroke} strokeWidth="0.4" />
        <text x="64" y="276" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.7">contour algorithm sketch · oct 2023</text>
      </svg>
    ),
    'audio-mapping-sketch': (
      <svg viewBox="0 0 440 300" className="w-full h-full">
        <rect width="440" height="300" fill="#F7F4EF" />
        {grid}
        <text x="64" y="40" fontSize="8" fill={ink} fontFamily="DM Mono" fontWeight="500">freq band → visual param</text>
        {[
          ['bass (20-250hz)', 'line weight', 0],
          ['mid (250-4khz)', 'curvature', 1],
          ['high (4k-20khz)', 'mark density', 2],
          ['amplitude (overall)', 'area fill', 3],
        ].map(([freq, param, i]) => (
          <g key={i}>
            <text x="64" y={72 + i*44} fontSize="7" fill={penStroke} fontFamily="DM Mono">{freq}</text>
            <line x1="200" y1={68 + i*44} x2="240" y2={68 + i*44} stroke={penStroke} strokeWidth="0.4" />
            <text x="248" y={72 + i*44} fontSize="7" fill={ink} fontFamily="DM Mono">{param}</text>
            <line x1="64" y1={78 + i*44} x2="380" y2={78 + i*44} stroke={gridStroke} strokeWidth="0.3" />
          </g>
        ))}
        <text x="64" y="276" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.7">freq-to-line mapping · ambient pulse · aug 2023</text>
      </svg>
    ),
    'material-experiments': (
      <svg viewBox="0 0 440 300" className="w-full h-full">
        <rect width="440" height="300" fill="#F7F4EF" />
        {grid}
        {[
          {x:64, label:'cotton canvas', reading:'18/20', ok:true},
          {x:170, label:'linen', reading:'17/20', ok:true},
          {x:276, label:'upholstery', reading:'8/20', ok:false},
        ].map(({x, label, reading, ok}) => (
          <g key={x}>
            <rect x={x} y={80} width={80} height={120} rx="0"
              fill={ok ? '#EDE9E3' : '#F7F4EF'}
              stroke={penStroke} strokeWidth="0.7"
              strokeDasharray={ok ? 'none' : '3,3'} />
            <text x={x+8} y={112} fontSize="7" fill={penStroke} fontFamily="DM Mono">{label}</text>
            <text x={x+8} y={132} fontSize="9" fill={ok ? ink : penStroke} fontFamily="DM Mono" fontWeight={ok ? '500':'400'}>{reading}</text>
            <text x={x+8} y={152} fontSize="7" fill={ok ? ink : '#8A8880'} fontFamily="DM Mono">
              {ok ? '✓ use' : '✗ skip'}
            </text>
          </g>
        ))}
        <text x="64" y="244" fontSize="7" fill={penStroke} fontFamily="DM Mono">sensor reading thru material · press to 5kg</text>
        <text x="64" y="276" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.7">material tests · jul 2023</text>
      </svg>
    ),
    'wiring-diagram': (
      <svg viewBox="0 0 440 300" className="w-full h-full">
        <rect width="440" height="300" fill="#F7F4EF" />
        {grid}
        {/* Pi board */}
        <rect x="160" y="100" width="120" height="80" fill="none" stroke={ink} strokeWidth="1" />
        <text x="175" y="130" fontSize="7" fill={ink} fontFamily="DM Mono">Raspberry Pi</text>
        <text x="185" y="145" fontSize="6" fill={penStroke} fontFamily="DM Mono">GPIO 17-27</text>
        {/* sensor lines */}
        {[0,1,2,3].map(i => (
          <g key={i}>
            <line x1="160" y1={112 + i*14} x2="80" y2={80 + i*30} stroke={penStroke} strokeWidth="0.5" />
            <circle cx="80" cy={80 + i*30} r="5" fill="none" stroke={penStroke} strokeWidth="0.5" />
            <text x="30" y={84 + i*30} fontSize="6" fill={penStroke} fontFamily="DM Mono">pir {i+1}</text>
          </g>
        ))}
        {/* power lines */}
        <line x1="280" y1="130" x2="370" y2="130" stroke={ink} strokeWidth="0.8" />
        <text x="330" y="122" fontSize="6" fill={ink} fontFamily="DM Mono">5v</text>
        <line x1="280" y1="148" x2="370" y2="148" stroke={penStroke} strokeWidth="0.5" strokeDasharray="2,2" />
        <text x="330" y="162" fontSize="6" fill={penStroke} fontFamily="DM Mono">gnd</text>
        <text x="64" y="276" fontSize="7" fill={penStroke} fontFamily="DM Mono" opacity="0.7">gpio wiring diagram · 16-channel array · jun 2023</text>
      </svg>
    ),
  };

  return sketches[id] || (
    <svg viewBox="0 0 440 300" className="w-full h-full">
      <rect width="440" height="300" fill="#F7F4EF" />
      {grid}
    </svg>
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
