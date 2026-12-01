// Original top-down aviation "toys" for the animated hero. Each is a small SVG
// with soft gradients so it reads as a rounded 3D object; a drop shadow is
// added by CSS. `u` is a unique id prefix so gradients never clash.

export function Suitcase({ u, color = "#ffd23f", dark = "#e09b00" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <rect x="36" y="6" width="28" height="16" rx="7" fill="none" stroke="#2b2b35" strokeWidth="5" />
      <rect x="10" y="17" width="80" height="72" rx="14" fill={`url(#${u}b)`} />
      {[30, 50, 70].map((x) => (
        <rect key={x} x={x - 2} y="22" width="4" height="62" rx="2" fill="rgba(0,0,0,0.12)" />
      ))}
      <rect x="10" y="17" width="80" height="10" rx="5" fill="rgba(255,255,255,0.35)" />
      <circle cx="74" cy="72" r="8" fill="#2f6bed" />
      <path d="M70 72h8M74 68v8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Passport({ u }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}p`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#24439a" />
          <stop offset="1" stopColor="#13265c" />
        </linearGradient>
      </defs>
      <rect x="20" y="6" width="62" height="88" rx="7" fill={`url(#${u}p)`} />
      <rect x="20" y="6" width="7" height="88" rx="3" fill="rgba(0,0,0,0.2)" />
      <g fill="none" stroke="#f0c75e" strokeWidth="2.4">
        <circle cx="52" cy="42" r="14" />
        <ellipse cx="52" cy="42" rx="6" ry="14" />
        <path d="M38 42h28M40 34h24M40 50h24" />
      </g>
      <rect x="36" y="66" width="32" height="4" rx="2" fill="#f0c75e" />
      <rect x="41" y="74" width="22" height="3" rx="1.5" fill="#f0c75e" opacity="0.8" />
    </svg>
  );
}

export function BoardingPass({ u, accent = "#ff6b4a" }) {
  return (
    <svg viewBox="0 0 140 70" aria-hidden="true">
      <defs>
        <mask id={`${u}m`}>
          <rect width="140" height="70" fill="#fff" />
          <circle cx="102" cy="4" r="6" fill="#000" />
          <circle cx="102" cy="66" r="6" fill="#000" />
        </mask>
        <linearGradient id={`${u}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9edf5" />
        </linearGradient>
      </defs>
      <g mask={`url(#${u}m)`}>
        <rect x="4" y="4" width="132" height="62" rx="8" fill={`url(#${u}w)`} />
        <rect x="4" y="4" width="132" height="15" rx="8" fill={accent} />
        <rect x="4" y="12" width="132" height="7" fill={accent} />
      </g>
      <path d="M16 12l6-2 6 2-6 1.5z" fill="#fff" />
      <rect x="14" y="27" width="22" height="9" rx="2" fill="#1d2b53" />
      <path d="M42 31h16" stroke="#9aa3b5" strokeWidth="2" strokeDasharray="2 2" />
      <path d="M58 28l5 3-5 3z" fill="#9aa3b5" />
      <rect x="66" y="27" width="22" height="9" rx="2" fill="#1d2b53" />
      <rect x="14" y="44" width="40" height="4" rx="2" fill="#c3c9d6" />
      <rect x="14" y="52" width="28" height="4" rx="2" fill="#c3c9d6" />
      <path d="M102 12v46" stroke="#c3c9d6" strokeWidth="1.5" strokeDasharray="3 3" />
      {[0, 3, 5, 9, 12, 14, 18, 21, 24].map((d, i) => (
        <rect key={i} x={110 + d} y="26" width={i % 3 === 0 ? 2 : 1.2} height="30" fill="#1d2b53" />
      ))}
    </svg>
  );
}

export function Coffee({ u }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}l`} cx="0.35" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dde6" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="42" fill="#c86b3c" />
      <circle cx="50" cy="50" r="36" fill={`url(#${u}l)`} />
      <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="3" />
      <rect x="54" y="24" width="14" height="7" rx="3.5" fill="#3b2a22" />
    </svg>
  );
}

export function Headphones({ u, color = "#ff6b4a" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}c`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffb39f" />
          <stop offset="1" stopColor={color} />
        </radialGradient>
      </defs>
      <path d="M20 58 C20 18, 80 18, 80 58" fill="none" stroke="#2b2b35" strokeWidth="8" strokeLinecap="round" />
      <path d="M20 58 C20 22, 80 22, 80 58" fill="none" stroke="#4a4a58" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="20" cy="66" rx="15" ry="18" fill={`url(#${u}c)`} />
      <ellipse cx="80" cy="66" rx="15" ry="18" fill={`url(#${u}c)`} />
      <ellipse cx="20" cy="66" rx="7" ry="9" fill="rgba(0,0,0,0.18)" />
      <ellipse cx="80" cy="66" rx="7" ry="9" fill="rgba(0,0,0,0.18)" />
    </svg>
  );
}

export function Sunglasses() {
  return (
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <path d="M8 22 L2 14 M112 22 L118 14" stroke="#2b2b35" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 26 Q60 18 70 26" fill="none" stroke="#2b2b35" strokeWidth="5" strokeLinecap="round" />
      <rect x="6" y="18" width="46" height="32" rx="14" fill="#1f2433" />
      <rect x="68" y="18" width="46" height="32" rx="14" fill="#1f2433" />
      <path d="M14 26 q8 -4 16 0" stroke="rgba(255,255,255,0.45)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M76 26 q8 -4 16 0" stroke="rgba(255,255,255,0.45)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Airliner seen from above, nose pointing up.
export function Plane({ u, tail = "#2f6bed", stripe = "#ffc61a" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}f`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#dfe4ee" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cdd3df" />
        </linearGradient>
      </defs>
      <path d="M50 38 L8 60 L8 66 L50 56 L92 66 L92 60 Z" fill="#eef1f7" />
      <path d="M50 40 L8 61 L8 66 L50 56 Z" fill="rgba(0,0,0,0.06)" />
      <rect x="24" y="54" width="7" height="12" rx="3" fill="#b9c0cf" />
      <rect x="69" y="54" width="7" height="12" rx="3" fill="#b9c0cf" />
      <path d="M50 80 L34 90 L34 93 L50 89 L66 93 L66 90 Z" fill="#eef1f7" />
      <rect x="44" y="6" width="12" height="88" rx="6" fill={`url(#${u}f)`} />
      <path d="M46.5 12 Q50 7 53.5 12 L53.5 16 L46.5 16 Z" fill="#1d2b53" />
      <rect x="48.5" y="78" width="3" height="16" rx="1.5" fill={tail} />
      <rect x="44" y="40" width="12" height="3" fill={stripe} />
    </svg>
  );
}

export function Cloud({ u }) {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}k`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3ecff" />
        </linearGradient>
      </defs>
      <g fill={`url(#${u}k)`}>
        <circle cx="38" cy="40" r="22" />
        <circle cx="64" cy="30" r="26" />
        <circle cx="88" cy="42" r="18" />
        <rect x="20" y="40" width="84" height="22" rx="11" />
      </g>
    </svg>
  );
}

export function Globe({ u }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${u}o`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#7cc6ff" />
          <stop offset="1" stopColor="#1e63c8" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="42" fill={`url(#${u}o)`} />
      <g fill="#5fd38a">
        <path d="M28 30 q10 -10 22 -4 q4 8 -6 12 q-6 2 -4 10 q-8 6 -14 -2 q-6 -8 2 -16z" />
        <path d="M58 52 q12 -4 18 6 q2 12 -10 16 q-8 2 -10 -8 q-2 -8 2 -14z" />
        <path d="M60 22 q8 0 12 6 q-6 4 -12 0z" />
      </g>
      <ellipse cx="36" cy="30" rx="12" ry="6" fill="rgba(255,255,255,0.35)" transform="rotate(-30 36 30)" />
    </svg>
  );
}

export function NeckPillow({ u, color = "#8b5cf6" }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}n`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <path d="M30 82 C8 66, 12 18, 50 16 C88 18, 92 66, 70 82" fill="none" stroke={`url(#${u}n)`} strokeWidth="24" strokeLinecap="round" />
      <path d="M30 70 C20 56, 24 30, 50 28" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function MealTray() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="4" y="4" width="112" height="82" rx="10" fill="#e9edf5" />
      <rect x="4" y="4" width="112" height="82" rx="10" fill="none" stroke="#c9d0dd" strokeWidth="3" />
      <circle cx="42" cy="48" r="26" fill="#ffffff" />
      <circle cx="42" cy="48" r="18" fill="#ffd8a8" />
      <circle cx="36" cy="44" r="6" fill="#7bc96f" />
      <circle cx="48" cy="52" r="7" fill="#e86a4a" />
      <circle cx="90" cy="28" r="12" fill="#ffffff" />
      <circle cx="90" cy="28" r="8" fill="#8b5a3c" />
      <rect x="78" y="52" width="26" height="22" rx="5" fill="#ffffff" />
      <rect x="82" y="56" width="18" height="14" rx="3" fill="#ffe08a" />
      <rect x="12" y="14" width="3" height="20" rx="1.5" fill="#9aa3b5" />
    </svg>
  );
}

export function PlaneWindow({ u }) {
  return (
    <svg viewBox="0 0 80 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aa8ff" />
          <stop offset="1" stopColor="#bfe3ff" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="72" height="92" rx="34" fill="#eef1f7" />
      <rect x="14" y="14" width="52" height="72" rx="26" fill={`url(#${u}s)`} />
      <circle cx="34" cy="66" r="9" fill="#fff" />
      <circle cx="46" cy="64" r="11" fill="#fff" />
      <rect x="14" y="14" width="52" height="22" rx="11" fill="#d7dce6" />
    </svg>
  );
}

export function Taxi() {
  return (
    <svg viewBox="0 0 60 100" aria-hidden="true">
      <rect x="2" y="16" width="8" height="16" rx="3" fill="#22222a" />
      <rect x="50" y="16" width="8" height="16" rx="3" fill="#22222a" />
      <rect x="2" y="66" width="8" height="16" rx="3" fill="#22222a" />
      <rect x="50" y="66" width="8" height="16" rx="3" fill="#22222a" />
      <rect x="6" y="6" width="48" height="88" rx="14" fill="#ffc61a" />
      <rect x="12" y="24" width="36" height="14" rx="5" fill="#2b3446" />
      <rect x="12" y="64" width="36" height="11" rx="5" fill="#2b3446" />
      <rect x="20" y="44" width="20" height="8" rx="2" fill="#ffffff" />
      <rect x="6" y="6" width="48" height="8" rx="4" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

export function Cone() {
  return (
    <svg viewBox="0 0 80 100" aria-hidden="true">
      <rect x="6" y="80" width="68" height="14" rx="4" fill="#e8572b" />
      <path d="M40 6 L64 82 L16 82 Z" fill="#ff7a45" />
      <path d="M33 30 L47 30 L51 44 L29 44 Z" fill="#ffffff" />
      <path d="M26 54 L54 54 L58 66 L22 66 Z" fill="#ffffff" />
      <path d="M40 6 L28 82 L16 82 Z" fill="rgba(255,255,255,0.18)" />
    </svg>
  );
}

export function RouteMap() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <path d="M4 10 L40 4 L80 10 L116 4 L116 82 L80 88 L40 82 L4 88 Z" fill="#f4f0e4" />
      <path d="M40 4 L40 82 M80 10 L80 88" stroke="rgba(0,0,0,0.08)" strokeWidth="2" />
      <path d="M14 70 Q50 20 98 30" fill="none" stroke="#e8572b" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" />
      <circle cx="14" cy="70" r="5" fill="#1d2b53" />
      <path d="M98 30 m-7 -10 a7 7 0 1 1 14 0 c0 6 -7 12 -7 12 s-7 -6 -7 -12z" fill="#e8572b" />
      <circle cx="98" cy="20" r="2.5" fill="#fff" />
    </svg>
  );
}

export function Camera() {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true">
      <rect x="30" y="6" width="26" height="12" rx="4" fill="#2b2b35" />
      <rect x="6" y="14" width="88" height="60" rx="12" fill="#3a3f4f" />
      <rect x="6" y="14" width="88" height="14" rx="7" fill="#4c5265" />
      <circle cx="52" cy="46" r="22" fill="#1b1e27" />
      <circle cx="52" cy="46" r="14" fill="#2f6bed" />
      <circle cx="47" cy="41" r="4" fill="rgba(255,255,255,0.6)" />
      <rect x="76" y="20" width="10" height="6" rx="2" fill="#ffc61a" />
    </svg>
  );
}

export function LuggageTag() {
  return (
    <svg viewBox="0 0 70 100" aria-hidden="true">
      <path d="M35 4 C35 4, 20 4, 22 18" fill="none" stroke="#2b2b35" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 26 L35 12 L60 26 L60 94 L10 94 Z" fill="#ff6b4a" />
      <circle cx="35" cy="26" r="5" fill="#2b2b35" opacity="0.85" />
      <rect x="18" y="44" width="34" height="34" rx="4" fill="#ffffff" />
      <rect x="23" y="52" width="24" height="3" rx="1.5" fill="#c3c9d6" />
      <rect x="23" y="60" width="18" height="3" rx="1.5" fill="#c3c9d6" />
      <rect x="23" y="68" width="22" height="3" rx="1.5" fill="#c3c9d6" />
    </svg>
  );
}

export function Sparkle({ color = "#ffe27a" }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z" fill={color} />
    </svg>
  );
}
