import { Suitcase } from "@/components/hero/AviationObjects";
import PauseOffscreen from "@/components/PauseOffscreen";

// Top of the Sponsors page: "Your ad never looked this good." over a tilted,
// drifting wall of video players. Every player shows a different kind of
// aviation clip and a different sponsor format for a sample (fictional) brand.
const BRANDS = [
  { name: "Roamly", kind: "eSIM", line: "Land connected in 190+ countries", cta: "Get 10% off", color: "#14b8a6", mark: "R" },
  { name: "ShieldWave", kind: "VPN", line: "Safe on every airport Wi-Fi", cta: "Try it free", color: "#5b5bf0", mark: "S" },
  { name: "Skyhop", kind: "Flights", line: "Cheap flights in one tap", cta: "Book now", color: "#ff6b4a", mark: "✈" },
  { name: "Packd", kind: "Luggage", line: "The carry-on that fits anywhere", cta: "Shop now", color: "#f59e0b", mark: "P" },
  { name: "Voya", kind: "Travel card", line: "Earn miles on every coffee", cta: "Apply today", color: "#22c55e", mark: "V" },
  { name: "Snooze", kind: "Neck pillow", line: "Sleep like you’re in first class", cta: "20% off", color: "#ec4899", mark: "Z" },
];

const SCENES = [
  { kind: "sky", title: "Inside the World’s Busiest Airport" },
  { kind: "runway", title: "How Pilots Take Off at Night" },
  { kind: "board", title: "Why Flights Get Delayed" },
  { kind: "cockpit", title: "What Pilots Actually Do Mid-Flight" },
  { kind: "map", title: "The World’s Longest Flight Route" },
  { kind: "cabin", title: "Why Plane Seats Keep Shrinking" },
  { kind: "bags", title: "Where Your Lost Luggage Really Goes" },
];

const FORMATS = ["card", "lower", "badge", "side"];

function Jet({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 40">
      <path d="M4 20 Q4 14 12 14 H80 Q96 14 98 20 Q96 26 80 26 H12 Q4 26 4 20Z" fill="#ffffff" />
      <path d="M44 14 L58 2 H64 L56 14Z M44 26 L58 38 H64 L56 26Z" fill="#e7ebf3" />
      <path d="M8 14 L4 4 H10 L18 14Z" fill="#ffc61a" />
      <path d="M84 16 Q92 16 94 20 H84Z" fill="#1d2b53" />
    </svg>
  );
}

function SceneArt({ kind, u }) {
  switch (kind) {
    case "sky":
      return (
        <div className="sv sv--sky">
          <span className="sph-cloud sph-cloud--1" />
          <span className="sph-cloud sph-cloud--2" />
          <Jet className="sph-jet" />
        </div>
      );
    case "runway":
      return (
        <div className="sv sv--runway">
          <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice">
            <path d="M68 46 H92 L150 90 H10 Z" fill="#1b1e2a" />
            {Array.from({ length: 8 }, (_, k) => {
              const t = k / 7, y = 47 + t * 43;
              return (
                <g key={k}>
                  <circle cx={68 - t * 58} cy={y} r={0.5 + t * 1.3} fill="#ffd27a" />
                  <circle cx={92 + t * 58} cy={y} r={0.5 + t * 1.3} fill="#ffd27a" />
                  <rect x={80 - 0.3 - t * 0.8} y={y - 1} width={0.6 + t * 1.6} height={1.2 + t * 2.5} fill="rgba(255,255,255,0.55)" />
                </g>
              );
            })}
            <g className="sv-rw-plane">
              <path d="M-14 0 L14 0 L14 1.4 L-14 1.4 Z M-1.6 -2 H1.6 V3 H-1.6 Z M-0.4 -7 L0.4 -7 L0.9 -1 L-0.9 -1 Z" fill="#cfd6e6" />
              <circle cx="-14" cy="0.7" r="1" fill="#ff4d4d" />
              <circle cx="14" cy="0.7" r="1" fill="#4dff88" />
            </g>
          </svg>
        </div>
      );
    case "board":
      return (
        <div className="sv sv--board">
          <div className="sv-board__head"><span>Departures</span><span>21:40</span></div>
          {[
            ["BS 101", "LONDON", "BOARDING", "#4ade80"],
            ["BS 214", "DUBAI", "DELAYED", "#f87171"],
            ["BS 330", "TOKYO", "ON TIME", "#ffc61a"],
            ["BS 407", "NEW YORK", "GATE 12", "#ffc61a"],
            ["BS 518", "SINGAPORE", "FINAL CALL", "#4ade80"],
          ].map(([f, c, s, col], k) => (
            <div key={f} className="sv-board__row" style={{ "--k": k }}>
              <span>{f}</span><span>{c}</span><span style={{ color: col }}>{s}</span>
            </div>
          ))}
        </div>
      );
    case "cockpit":
      return (
        <div className="sv sv--cockpit">
          <div className="sv-ck__horizon" />
          <svg className="sv-ck__frame" viewBox="0 0 160 90" preserveAspectRatio="none">
            <path fillRule="evenodd" fill="#0c0f18" d="M0 0 H160 V90 H0 Z M14 12 L74 8 L74 52 L8 56 Z M86 8 L146 12 L152 56 L86 52 Z" />
            <rect x="0" y="62" width="160" height="28" fill="#141824" />
            {[18, 46, 96, 124].map((x, k) => (
              <rect key={x} x={x} y="66" width="20" height="14" rx="1.5" fill={k % 2 ? "#123d2a" : "#0f2147"} stroke="#2a3348" strokeWidth="0.6" />
            ))}
            <circle cx="80" cy="74" r="6" fill="#0f2147" stroke="#2a3348" strokeWidth="0.6" />
            <path d="M74 74 H86" stroke="#4dd0ff" strokeWidth="0.8" />
            <path d="M22 76 l4 -4 l4 2 l4 -5 l4 3 M100 76 l4 -2 l4 1 l4 -4 l4 2" fill="none" stroke="#4ade80" strokeWidth="0.7" />
          </svg>
        </div>
      );
    case "map":
      return (
        <div className="sv sv--map">
          <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice">
            <path d="M8 30 Q20 14 40 20 Q52 26 48 40 Q40 56 22 52 Q6 46 8 30Z M60 14 Q80 6 98 16 Q104 30 92 36 Q74 40 64 30Z M70 48 Q86 44 92 56 Q90 74 76 76 Q64 70 70 48Z M112 26 Q132 16 150 28 Q156 46 140 54 Q120 56 112 44Z" fill="#b7dba9" />
            <path id={`${u}r`} d="M28 36 Q70 -2 132 36" fill="none" stroke="#ef5a2f" strokeWidth="1.2" strokeDasharray="3 2.4" />
            <circle cx="28" cy="36" r="2" fill="#ef5a2f" />
            <circle cx="132" cy="36" r="2" fill="#ef5a2f" />
            <g>
              <path d="M-4 0 L4 0 M0 -3 L2 0 L0 3 M-3.5 -1.4 L-4 0 L-3.5 1.4" stroke="#1d2b53" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href={`#${u}r`} />
              </animateMotion>
            </g>
          </svg>
        </div>
      );
    case "cabin":
      return (
        <div className="sv sv--cabin">
          <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice">
            <path d="M0 0 H160 V18 Q80 6 0 18 Z" fill="#e9e4dc" />
            <path d="M0 18 Q80 6 160 18 V24 Q80 13 0 24 Z" fill="#cfc7bb" />
            <rect x="74" y="20" width="12" height="70" fill="#5c6f8a" opacity="0.35" />
            {[0, 1, 2, 3].map((r) => {
              const s = 1 - r * 0.2, y = 88 - r * 14, w = 30 * s, gap = 8 * s;
              return (
                <g key={r} opacity={1 - r * 0.12}>
                  {[-1, 1].map((side) => [0, 1].map((n) => {
                    const x = 80 + side * (gap / 2 + 4 * s + n * (w + 2 * s)) - (side < 0 ? w : 0);
                    return (
                      <g key={`${side}${n}`}>
                        <rect x={x} y={y - 26 * s} width={w} height={26 * s} rx={5 * s} fill="#2f3d63" />
                        <rect x={x + w * 0.3} y={y - 21 * s} width={w * 0.4} height={8 * s} rx={1} fill="#7fb6ff" opacity="0.9" />
                      </g>
                    );
                  }))}
                </g>
              );
            })}
          </svg>
        </div>
      );
    case "bags":
    default:
      return (
        <div className="sv sv--bags">
          <span className="sv-bags__sign">Baggage 4</span>
          <div className="sv-bags__belt" />
          <div className="sv-bags__track">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span key={k} className="sv-bags__bag" style={{ "--k": k }}>
                <Suitcase u={`${u}b${k}`} color={["#ffd23f", "#ef5a2f", "#2f6bed", "#14b8a6", "#8b5cf6", "#f472b6"][k]} dark={["#e09b00", "#b8401f", "#1d47a8", "#0b7f74", "#5b36b8", "#c23d84"][k]} />
              </span>
            ))}
          </div>
        </div>
      );
  }
}

function Ad({ brand, format }) {
  if (format === "badge") {
    return (
      <div className="sph-ad sph-ad--badge">
        <span className="sph-ad__mark">{brand.mark}</span>
        <span className="sph-ad__text"><span>Sponsored by</span><strong>{brand.name}</strong></span>
      </div>
    );
  }
  if (format === "lower") {
    return (
      <div className="sph-ad sph-ad--lower">
        <span className="sph-ad__mark">{brand.mark}</span>
        <span className="sph-ad__text"><strong>{brand.name} <em>{brand.kind}</em></strong><span>{brand.line}</span></span>
        <span className="sph-ad__cta">{brand.cta}</span>
      </div>
    );
  }
  if (format === "side") {
    return (
      <div className="sph-ad sph-ad--side">
        <span className="sph-ad__tag">Ad</span>
        <span className="sph-ad__mark">{brand.mark}</span>
        <strong>{brand.name}</strong>
        <span>{brand.line}</span>
        <span className="sph-ad__cta">{brand.cta}</span>
      </div>
    );
  }
  return (
    <div className="sph-ad sph-ad--card">
      <span className="sph-ad__tag">Sponsored segment</span>
      <div className="sph-ad__card">
        <span className="sph-ad__mark">{brand.mark}</span>
        <span className="sph-ad__text"><strong>{brand.name} <em>{brand.kind}</em></strong><span>{brand.line}</span></span>
        <span className="sph-ad__cta">{brand.cta}</span>
      </div>
    </div>
  );
}

function Player({ n, seed }) {
  const scene = SCENES[(n * 3 + seed) % SCENES.length];
  const brand = BRANDS[(n * 5 + seed * 2) % BRANDS.length];
  const format = FORMATS[(n + seed) % FORMATS.length];
  const u = `sp${seed}x${n}`;
  return (
    <div className="sph-player" style={{ "--c": brand.color, "--d": `${-((n * 3.7 + seed * 1.9) % 10)}s` }}>
      <div className="sph-video">
        <SceneArt kind={scene.kind} u={u} />
        <span className="sph-channel"><b>B</b>Beyond Sky</span>
        <Ad brand={brand} format={format} />
      </div>
      <div className="sph-controls">
        <div className="sph-track"><span className="sph-track__ad" /><span className="sph-track__played" /></div>
        <div className="sph-meta"><span className="sph-play" /><span className="sph-title">{scene.title}</span></div>
      </div>
    </div>
  );
}

function Row({ seed, reverse }) {
  const count = 5;
  const players = Array.from({ length: count }, (_, n) => n);
  return (
    <div className={`sph-row${reverse ? " sph-row--rev" : ""}`}>
      <div className="sph-track-row">
        {[...players, ...players].map((n, k) => (
          <Player key={k} n={n} seed={seed} />
        ))}
      </div>
    </div>
  );
}

export default function SponsorHero() {
  return (
    <section className="sph" aria-labelledby="sph-title">
      <PauseOffscreen />
      <div className="sph-wall" aria-hidden="true">
        <div className="sph-plane">
          <Row seed={0} />
          <Row seed={2} reverse />
          <Row seed={5} />
        </div>
      </div>
      <div className="sph-inner">
        <h1 className="sph-title-main" id="sph-title">Your ad never looked this good.</h1>
      </div>
    </section>
  );
}
