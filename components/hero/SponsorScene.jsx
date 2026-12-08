import PauseOffscreen from "@/components/PauseOffscreen";

// Sponsors section illustration: over-the-shoulder view of a traveller at an
// airport gate watching a Beyond Sky video on a laptop, while a native sponsor
// segment cycles through three sample (fictional) brands. The laptop screen is
// HTML so the text stays crisp; everything else is SVG in the same 600x400 frame.

const BRANDS = [
  { name: "Roamly", kind: "eSIM", line: "Land connected in 190+ countries", cta: "Get 10% off", color: "#14b8a6", mark: "R" },
  { name: "ShieldWave", kind: "VPN", line: "Safe on every airport Wi-Fi", cta: "Try it free", color: "#5b5bf0", mark: "S" },
  { name: "Skyhop", kind: "Flights", line: "Cheap flights in one tap", cta: "Book now", color: "#ff6b4a", mark: "✈" },
];

function Backdrop() {
  return (
    <svg className="ss-layer" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f59a6b" />
          <stop offset="0.65" stopColor="#ffd39a" />
          <stop offset="1" stopColor="#ffe6bf" />
        </linearGradient>
        <radialGradient id="ss-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* terminal wall */}
      <rect width="600" height="400" fill="#1d2340" />
      {/* big gate window */}
      <rect x="0" y="18" width="600" height="250" fill="url(#ss-sky)" />
      <circle cx="430" cy="190" r="70" fill="url(#ss-sun)" />
      <circle cx="430" cy="196" r="22" fill="#fff3d1" opacity="0.9" />
      {/* runway and far hangars */}
      <rect x="0" y="222" width="600" height="46" fill="#4b4f6b" />
      <path d="M0 238 H600" stroke="#ffe7a6" strokeWidth="1.5" strokeDasharray="14 12" opacity="0.7" />
      <path d="M20 222 h60 v-18 h-60z M470 222 h90 v-24 h-90z" fill="#3a3f5c" opacity="0.8" />
      {/* plane taking off outside */}
      <g className="ss-takeoff">
        <path d="M0 0 h44 q10 0 14 5 l-14 4 h-40 l-8 -9 z" fill="#2a2f4a" />
        <path d="M18 3 l12 12 h5 l-6 -12z" fill="#2a2f4a" />
        <path d="M2 0 l-4 -9 h5 l7 9z" fill="#2a2f4a" />
      </g>
      {/* window frame */}
      <g fill="#151a30">
        <rect x="0" y="12" width="600" height="10" />
        <rect x="0" y="264" width="600" height="12" />
        {[0, 150, 300, 450, 590].map((x) => (
          <rect key={x} x={x} y="18" width="10" height="250" />
        ))}
      </g>
      {/* departure board */}
      <rect x="22" y="36" width="112" height="42" rx="4" fill="#0e1222" />
      <g fill="#ffc61a" fontFamily="monospace" fontSize="9" fontWeight="700">
        <text x="30" y="52">BS 777  LHR</text>
        <text x="30" y="68" fill="#7ee08a">BOARDING</text>
      </g>
      {/* floor, far seats */}
      <rect x="0" y="276" width="600" height="124" fill="#171c33" />
      <g fill="#262c4b">
        <rect x="18" y="290" width="40" height="26" rx="6" />
        <rect x="62" y="290" width="40" height="26" rx="6" />
        <rect x="106" y="290" width="40" height="26" rx="6" />
      </g>
      {/* table under the laptop */}
      <path d="M120 330 H600 V400 H60 Z" fill="#2b2f4d" />
      <path d="M120 330 H600 V336 H114 Z" fill="#3a3f63" />
    </svg>
  );
}

function Laptop() {
  return (
    <svg className="ss-layer" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="ss-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#bcd6ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#bcd6ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ss-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6dbe6" />
          <stop offset="1" stopColor="#9aa2b4" />
        </linearGradient>
      </defs>
      {/* screen light spilling onto the table and wall */}
      <ellipse cx="375" cy="200" rx="250" ry="170" fill="url(#ss-glow)" />
      {/* lid */}
      <rect x="188" y="66" width="374" height="238" rx="14" fill="#c9cfdb" />
      <rect x="194" y="72" width="362" height="226" rx="10" fill="#0d0f17" />
      {/* base */}
      <path d="M160 304 H590 L600 322 Q600 328 592 328 H158 Q150 328 150 322 Z" fill="url(#ss-base)" />
      <rect x="345" y="304" width="60" height="5" rx="2.5" fill="#8b93a6" />
    </svg>
  );
}

function Traveller() {
  return (
    <svg className="ss-layer ss-traveller" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ss-hoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd23f" />
          <stop offset="1" stopColor="#e0a400" />
        </linearGradient>
      </defs>
      {/* arm reaching to the trackpad */}
      <path d="M210 370 Q260 330 318 318" fill="none" stroke="#e0a400" strokeWidth="34" strokeLinecap="round" />
      <ellipse cx="326" cy="316" rx="17" ry="11" fill="#c98a5c" />
      {/* shoulders */}
      <path d="M-10 400 Q-6 318 80 304 Q150 292 220 318 Q262 334 268 400 Z" fill="url(#ss-hoodie)" />
      <path d="M86 312 Q120 336 164 314" fill="none" stroke="#c78f00" strokeWidth="5" strokeLinecap="round" />
      {/* head from behind */}
      <ellipse cx="124" cy="276" rx="28" ry="12" fill="#a36f47" />
      <circle cx="124" cy="236" r="50" fill="#2a1e1a" />
      <ellipse cx="172" cy="244" rx="9" ry="13" fill="#c98a5c" />
      <path d="M86 214 Q118 190 160 206" fill="none" stroke="#3d2c26" strokeWidth="5" strokeLinecap="round" />
      {/* headphones */}
      <path d="M78 236 Q80 176 124 172 Q170 176 172 228" fill="none" stroke="#ff6b4a" strokeWidth="8" strokeLinecap="round" />
      <rect x="160" y="226" width="20" height="30" rx="8" fill="#ff6b4a" />
      {/* rim light from the screen */}
      <path d="M168 210 Q178 236 168 262" fill="none" stroke="#cfe0ff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export default function SponsorScene() {
  return (
    <div className="ss" role="img" aria-label="A traveller at an airport gate watching a Beyond Sky video on a laptop, with a sponsor segment for sample eSIM, VPN and flight-booking brands">
      <PauseOffscreen />
      <Backdrop />
      <Laptop />

      {/* what's on the laptop screen */}
      <div className="ss-screen" aria-hidden="true">
        <div className="ss-video">
          <span className="ss-cloud ss-cloud--1" />
          <span className="ss-cloud ss-cloud--2" />
          <span className="ss-cloud ss-cloud--3" />
          <svg className="ss-jet" viewBox="0 0 100 40">
            <path d="M4 20 Q4 14 12 14 H80 Q96 14 98 20 Q96 26 80 26 H12 Q4 26 4 20Z" fill="#ffffff" />
            <path d="M44 14 L58 2 H64 L56 14Z M44 26 L58 38 H64 L56 26Z" fill="#e7ebf3" />
            <path d="M8 14 L4 4 H10 L18 14Z" fill="#2f6bed" />
            <path d="M84 16 Q92 16 94 20 H84Z" fill="#1d2b53" />
          </svg>

          <div className="ss-channel">
            <span className="ss-avatar">B</span>
            <span>Beyond Sky</span>
          </div>

          {BRANDS.map((b, i) => (
            <div key={b.name} className="ss-ad" style={{ "--c": b.color, "--i": i }}>
              <span className="ss-ad__tag">Sponsored segment</span>
              <div className="ss-ad__card">
                <span className="ss-ad__mark">{b.mark}</span>
                <span className="ss-ad__text">
                  <strong>
                    {b.name} <em>{b.kind}</em>
                  </strong>
                  <span>{b.line}</span>
                </span>
                <span className="ss-ad__cta">{b.cta}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="ss-controls">
          <div className="ss-track">
            <span className="ss-track__ad" />
            <span className="ss-track__played" />
          </div>
          <div className="ss-buttons">
            <span className="ss-play" />
            <span className="ss-time">4:12 / 15:00</span>
            <span className="ss-title">Inside the World’s Busiest Airport</span>
          </div>
        </div>
      </div>

      <Traveller />
    </div>
  );
}
