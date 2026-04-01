export default function SensorArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Concentric rings */}
      <circle cx="150" cy="150" r="110" fill="none" stroke="#C8C4BC" strokeWidth="0.5" />
      <circle cx="150" cy="150" r="78" fill="none" stroke="#C8C4BC" strokeWidth="0.5" />
      <circle cx="150" cy="150" r="46" fill="none" stroke="#C8C4BC" strokeWidth="0.5" />
      <circle cx="150" cy="150" r="14" fill="none" stroke="#C8C4BC" strokeWidth="0.5" />

      {/* Axis lines */}
      <line x1="150" y1="10" x2="150" y2="40" stroke="#C8C4BC" strokeWidth="0.5" />
      <line x1="150" y1="260" x2="150" y2="290" stroke="#C8C4BC" strokeWidth="0.5" />
      <line x1="10" y1="150" x2="40" y2="150" stroke="#C8C4BC" strokeWidth="0.5" />
      <line x1="260" y1="150" x2="290" y2="150" stroke="#C8C4BC" strokeWidth="0.5" />

      {/* Diagonal tick lines */}
      <line x1="72" y1="72" x2="90" y2="90" stroke="#C8C4BC" strokeWidth="0.5" />
      <line x1="228" y1="72" x2="210" y2="90" stroke="#C8C4BC" strokeWidth="0.5" />
      <line x1="72" y1="228" x2="90" y2="210" stroke="#C8C4BC" strokeWidth="0.5" />
      <line x1="228" y1="228" x2="210" y2="210" stroke="#C8C4BC" strokeWidth="0.5" />

      {/* Sensor endpoint dots */}
      {[
        [150, 40], [150, 260], [40, 150], [260, 150],
        [90, 90], [210, 90], [90, 210], [210, 210],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill="#8A8880" />
      ))}

      {/* Animated signal path */}
      <path
        d="M40 150 Q95 105 150 150 Q205 195 260 150"
        fill="none"
        stroke="#1A1A1A"
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        <animate
          attributeName="d"
          values="
            M40 150 Q95 105 150 150 Q205 195 260 150;
            M40 150 Q95 185 150 150 Q205 115 260 150;
            M40 150 Q95 105 150 150 Q205 195 260 150
          "
          dur="5s"
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
        />
      </path>

      {/* Ghost secondary wave */}
      <path
        d="M40 150 Q95 120 150 150 Q205 180 260 150"
        fill="none"
        stroke="#C8C4BC"
        strokeWidth="0.5"
        strokeLinecap="round"
        opacity="0.5"
      >
        <animate
          attributeName="d"
          values="
            M40 150 Q95 120 150 150 Q205 180 260 150;
            M40 150 Q95 170 150 150 Q205 130 260 150;
            M40 150 Q95 120 150 150 Q205 180 260 150
          "
          dur="7s"
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
        />
      </path>

      {/* Travelling dot */}
      <circle r="3.5" fill="#1A1A1A">
        <animateMotion
          path="M-110 0 Q-55 -45 0 0 Q55 45 110 0"
          dur="5s"
          repeatCount="indefinite"
          calcMode="spline"
          keySplines="0.45 0 0.55 1"
        />
      </circle>
    </svg>
  );
}
