// Pure-SVG salsa macha jar with the premium circular Machita label.
// Used as the hero product mockup and as a fallback inside product cards.
export default function JarMockup({ className = '', accent = 'gold' }) {
  const labelStroke = accent === 'chile' ? '#c63a2a' : '#d9a441'

  return (
    <svg
      className={className}
      viewBox="0 0 260 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Machita salsa macha jar"
    >
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a2b22" />
          <stop offset="0.5" stopColor="#241b18" />
          <stop offset="1" stopColor="#15100e" />
        </linearGradient>
        <linearGradient id="salsa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e2417" />
          <stop offset="1" stopColor="#5c160d" />
        </linearGradient>
        <radialGradient id="lid" cx="0.4" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#e7c074" />
          <stop offset="1" stopColor="#a9781f" />
        </radialGradient>
        <clipPath id="labelClip">
          <circle cx="130" cy="118" r="49" />
        </clipPath>
      </defs>

      {/* soft shadow */}
      <ellipse cx="130" cy="344" rx="86" ry="14" fill="#000" opacity="0.45" />

      {/* lid */}
      <rect x="78" y="20" width="104" height="34" rx="10" fill="url(#lid)" />
      <rect x="84" y="50" width="92" height="14" rx="4" fill="#7c560f" />

      {/* jar body */}
      <path
        d="M70 64 h120 a18 18 0 0 1 18 18 v228 a26 26 0 0 1 -26 26 H78 a26 26 0 0 1 -26 -26 V82 a18 18 0 0 1 18 -18 Z"
        fill="url(#glass)"
        stroke={labelStroke}
        strokeOpacity="0.35"
        strokeWidth="2"
      />

      {/* salsa fill with chile/seed flecks */}
      <path
        d="M58 150 h144 v150 a24 24 0 0 1 -24 24 H82 a24 24 0 0 1 -24 -24 Z"
        fill="url(#salsa)"
      />
      <g fill="#e7b54a" opacity="0.85">
        <circle cx="86" cy="200" r="3" />
        <circle cx="150" cy="225" r="2.4" />
        <circle cx="110" cy="260" r="2.8" />
        <circle cx="176" cy="270" r="2.2" />
        <circle cx="78" cy="285" r="2.4" />
      </g>
      <g fill="#3a0f08" opacity="0.7">
        <circle cx="120" cy="190" r="3.4" />
        <circle cx="168" cy="245" r="3" />
        <circle cx="96" cy="240" r="2.6" />
      </g>

      {/* circular premium label */}
      <circle cx="130" cy="118" r="52" fill="#16110f" stroke={labelStroke} strokeWidth="3" />

      {/* SVG text fallback (shown if /logo.png is missing) */}
      <circle cx="130" cy="118" r="44" fill="none" stroke={labelStroke} strokeOpacity="0.4" strokeWidth="1" />
      <text
        x="130"
        y="112"
        textAnchor="middle"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="26"
        fill={labelStroke}
      >
        Machita
      </text>
      <text
        x="130"
        y="132"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="8"
        letterSpacing="3"
        fill="#f5ecd9"
      >
        SALSA MACHA
      </text>

      {/* Real logo as the jar label — covers the text fallback when present */}
      <image
        href="/logo.jpg"
        x="81"
        y="69"
        width="98"
        height="98"
        clipPath="url(#labelClip)"
        preserveAspectRatio="xMidYMid slice"
      />
      {/* rim drawn on top so the label edge stays crisp */}
      <circle cx="130" cy="118" r="52" fill="none" stroke={labelStroke} strokeWidth="3" />
    </svg>
  )
}
