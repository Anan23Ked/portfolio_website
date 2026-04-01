export default function InstallationGraphic({ id, dark = true, className = '' }) {
  const stroke = dark ? '#3A3836' : '#C8C4BC';
  const accent = dark ? '#EDE9E3' : '#1A1A1A';
  const bg = dark ? '#1A1A1A' : '#EDE9E3';

  const graphics = {
    'breath-of-the-room': (
      <svg viewBox="0 0 480 320" className={`w-full h-full ${className}`} aria-hidden="true">
        <rect width="480" height="320" fill={bg} />
        {/* sensor dots in field */}
        {[[60,80],[160,50],[280,90],[400,60],[120,180],[240,200],[360,170],[60,260],[200,250],[380,270]].map(([cx,cy],i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="3" fill={stroke} />
            <circle cx={cx} cy={cy} r="14" fill="none" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
          </g>
        ))}
        {/* connecting lines */}
        <path d="M60 80 L160 50 L280 90 L400 60" fill="none" stroke={stroke} strokeWidth="0.4" />
        <path d="M120 180 L240 200 L360 170" fill="none" stroke={stroke} strokeWidth="0.4" />
        {/* main wave — animated */}
        <path d="M40 160 Q120 110 200 160 Q280 210 360 160 Q420 130 460 160"
          fill="none" stroke={accent} strokeWidth="1.2" strokeLinecap="round">
          <animate attributeName="d"
            values="M40 160 Q120 110 200 160 Q280 210 360 160 Q420 130 460 160;M40 160 Q120 200 200 160 Q280 120 360 160 Q420 185 460 160;M40 160 Q120 110 200 160 Q280 210 360 160 Q420 130 460 160"
            dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
        </path>
        {/* ghost wave */}
        <path d="M40 160 Q120 130 200 160 Q280 190 360 160 Q420 145 460 160"
          fill="none" stroke={accent} strokeWidth="0.4" opacity="0.3" strokeLinecap="round">
          <animate attributeName="d"
            values="M40 160 Q120 130 200 160 Q280 190 360 160 Q420 145 460 160;M40 160 Q120 185 200 160 Q280 135 360 160 Q420 172 460 160;M40 160 Q120 130 200 160 Q280 190 360 160 Q420 145 460 160"
            dur="9s" repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" />
        </path>
      </svg>
    ),

    'light-grid-resonance': (
      <svg viewBox="0 0 480 320" className={`w-full h-full ${className}`} aria-hidden="true">
        <rect width="480" height="320" fill={bg} />
        {/* 6x4 LED grid */}
        {Array.from({length: 6}).map((_,col) =>
          Array.from({length: 4}).map((_,row) => {
            const x = 60 + col * 62;
            const y = 50 + row * 58;
            const brightness = Math.random() > 0.5;
            return (
              <rect key={`${col}-${row}`}
                x={x} y={y} width={44} height={40} rx="1"
                fill={brightness ? (dark ? '#2C2C2A' : '#C8C4BC') : stroke}
                opacity={brightness ? 0.9 : 0.2}
              />
            );
          })
        )}
        {/* proximity circles */}
        <circle cx="182" cy="129" r="22" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.5" />
        <circle cx="182" cy="129" r="40" fill="none" stroke={accent} strokeWidth="0.3" opacity="0.25" />
        <circle cx="306" cy="71" r="18" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.4" />
      </svg>
    ),

    'topographic-memory': (
      <svg viewBox="0 0 480 320" className={`w-full h-full ${className}`} aria-hidden="true">
        <rect width="480" height="320" fill={bg} />
        {[0,1,2,3,4,5,6].map(i => (
          <polygon key={i}
            points={`240,${20 + i*20} ${440 - i*22},${290 - i*4} ${40 + i*22},${290 - i*4}`}
            fill="none" stroke={stroke} strokeWidth="0.5" opacity={1 - i*0.1}
          />
        ))}
        {/* pressure hotspot */}
        <ellipse cx="180" cy="220" rx="60" ry="30" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.4" />
        <ellipse cx="180" cy="220" rx="35" ry="18" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.6" />
        <ellipse cx="180" cy="220" rx="14" ry="8" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.8" />
        <circle cx="240" cy="20" r="3" fill={accent} opacity="0.7" />
      </svg>
    ),

    'ambient-pulse': (
      <svg viewBox="0 0 480 320" className={`w-full h-full ${className}`} aria-hidden="true">
        <rect width="480" height="320" fill={bg} />
        <line x1="40" y1="290" x2="450" y2="290" stroke={stroke} strokeWidth="0.4" />
        <line x1="40" y1="30" x2="40" y2="290" stroke={stroke} strokeWidth="0.4" />
        {/* frequency bands */}
        {[0,1,2,3,4].map(i => (
          <path key={i}
            d={`M40 ${160 + i*12} C120 ${160 + i*12 - 50 + i*8} 200 ${160 + i*12 + 30} 280 ${160 + i*12 - 40 + i*5} C360 ${160 + i*12 + 20} 420 ${160 + i*12 - 15} 450 ${160 + i*12 - 10}`}
            fill="none" stroke={i===0 ? accent : stroke}
            strokeWidth={i===0 ? 1.2 : 0.4}
            opacity={i===0 ? 0.9 : 0.35 - i*0.05}
          />
        ))}
        {/* mic array dots */}
        {[[120,160],[240,160],[360,160],[240,90]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill={stroke} opacity="0.5" />
        ))}
        <line x1="120" y1="160" x2="240" y2="90" stroke={stroke} strokeWidth="0.3" opacity="0.3" />
        <line x1="360" y1="160" x2="240" y2="90" stroke={stroke} strokeWidth="0.3" opacity="0.3" />
        <line x1="120" y1="160" x2="360" y2="160" stroke={stroke} strokeWidth="0.3" opacity="0.3" />
      </svg>
    ),
  };

  return graphics[id] || (
    <svg viewBox="0 0 480 320" className={`w-full h-full ${className}`}>
      <rect width="480" height="320" fill={bg} />
      <circle cx="240" cy="160" r="80" fill="none" stroke={stroke} strokeWidth="0.5" />
    </svg>
  );
}
