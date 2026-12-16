const STEPS = [
  {
    label: '01 / Observe',
    title: 'Things I see',
    items: ['Data', 'Patterns', 'Interactions'],
    hasBullets: true,
    diagramPosition: 'left-12 top-36 max-w-xs',
  },
  {
    label: '02 / Materials',
    title: 'And get my hands dirty with',
    items: ['Sensors', 'Actuators', 'Paper', 'Paint', 'Microcontrollers'],
    diagramPosition: 'right-10 top-52 max-w-xs text-right',
  },
  {
    label: '03 / Making',
    title: 'And add a little bit of spice',
    items: ['Sketching', 'Programming', 'Circuit Design', 'Soldering', 'Prototyping'],
    diagramPosition: 'left-24 top-[470px] max-w-xs',
  },
  {
    label: '04 / Outcome',
    title: 'To make',
    items: ['Interactive Installations', 'Physical Computing', 'Products', 'Physicalised Data'],
    diagramPosition: 'right-12 top-[620px] max-w-sm text-right',
  },
];

const DIAGRAM_LINES = {
  viewBox: '0 0 1200 850',
  paths: [
    // Main stem
    'M600 100 C600 280 600 350 600 350',
    'M600 400 C600 440 600 500 600 840',
    // Branches
    'M600 220 C700 20 400 200 220 180',
    'M600 320 C900 30 70 260 900 250',
    'M600 430 C500 900 900 300 500 500 C510 500 180 620 100 500',
    'M600 520 C700 760 1020 550 1000 690 C1000 720 800 800 1050 840',
  ],
  dots: [[600, 220], [600, 320], [600, 430], [600, 520]],
};

// One line per step, drawn in the gap above it.
const THREAD_LINES = [
  {
    viewBox: '0 0 320 120',
    paths: ['M160 4 C160 52 222 84 226 48 C229 18 168 22 150 54 C130 92 24 48 24 114'],
    dots: [[160, 6]],
  },
  {
    viewBox: '0 0 320 120',
    paths: ['M24 6 C24 78 120 100 172 78 C214 60 204 16 170 24 C134 34 152 92 214 84 C258 78 296 70 296 114'],
    dots: [[24, 6]],
  },
  {
    viewBox: '0 0 320 120',
    paths: ['M296 6 C296 60 236 40 190 62 C150 82 160 112 186 102 C216 88 190 44 140 52 C90 60 24 52 24 114'],
    dots: [[296, 6]],
  },
  {
    viewBox: '0 0 320 130',
    paths: ['M24 6 C24 92 120 50 170 44 C226 38 230 76 196 82 C160 88 168 44 214 52 C262 60 296 74 296 124'],
    dots: [[24, 6]],
  },
];

function DashedLines({ viewBox, paths, dots, className }) {
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      <g stroke="#927926" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="10 5" fill="none">
        {paths.map((path) => (
          <path key={path} d={path} />
        ))}
        {dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#bd3416" />
        ))}
      </g>
    </svg>
  );
}

/** Original layout: steps placed around a central stem. Only fits from the `xl` breakpoint (1280px) up. */
function PracticeDiagram({ className = '' }) {
  return (
    <div className={`relative max-w-7xl mx-auto h-[850px] px-8 ${className}`}>
      <div className="absolute left-1/2 -translate-x-1/2 top-0 text-center">
        <h2 className="font-serif text-5xl text-ink bg-[#F8F3D6] px-10 py-2 inline-block">
          Anatomy of my Practice
        </h2>
      </div>

      <DashedLines {...DIAGRAM_LINES} className="absolute inset-0 w-full h-full pointer-events-none" />

      {STEPS.map(({ label, title, items, hasBullets, diagramPosition }) => (
        <div key={label} className={`absolute ${diagramPosition}`}>
          <p className="label mb-2">{label}</p>
          <h3 className="font-serif text-4xl mb-5">{title}</h3>
          <ul className="space-y-2 font-sans text-stone-warm">
            {items.map((item) => (
              <li key={item}>{hasBullets ? `• ${item}` : item}</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="absolute left-1/2 top-[360px] -translate-x-1/2 w-56 text-center font-serif italic text-2xl text-[#bd3416]">
        Curiosity
      </p>
    </div>
  );
}

/** Layout below `xl`: one column, with a line wandering from step to step. */
function WanderingThread({ className = '' }) {
  return (
    <div className={`max-w-md mx-auto px-6 ${className}`}>
      <h2 className="w-fit max-w-[260px] mx-auto px-6 pt-2.5 pb-3.5 font-serif text-4xl leading-[1.1] text-center [text-wrap:balance] text-ink bg-[#F8F3D6]">
        Anatomy of my Practice
      </h2>

      <p className="mt-7 font-serif italic text-[26px] leading-tight text-center text-[#bd3416]">Curiosity</p>

      <ol>
        {STEPS.map(({ label, title, items }, index) => {
          const isRight = index % 2 === 1;

          return (
            <li key={label}>
              <DashedLines {...THREAD_LINES[index]} className="block w-full h-auto mt-1.5 mb-2.5" />
              <div className={`max-w-[270px] ${isRight ? 'ml-auto text-right' : ''}`}>
                <p className="label text-[11px] text-stone-warm mb-2">{label}</p>
                <h3 className="font-serif text-3xl leading-[1.15] [text-wrap:balance] text-ink mb-3">{title}</h3>
                <ul className="space-y-1 font-sans text-stone-warm">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function AnatomyOfMyPractice() {
  return (
    <>
      <WanderingThread className="xl:hidden" />
      <PracticeDiagram className="hidden xl:block" />
    </>
  );
}
