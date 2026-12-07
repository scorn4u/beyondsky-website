// Top of the Sponsors page: "Your ad never looked this good." over a tilted,
// drifting wall of video players, each running a native sponsor segment for a
// sample (fictional) brand.
const BRANDS = [
  { name: "Roamly", kind: "eSIM", line: "Land connected in 190+ countries", cta: "Get 10% off", color: "#14b8a6", mark: "R" },
  { name: "ShieldWave", kind: "VPN", line: "Safe on every airport Wi-Fi", cta: "Try it free", color: "#5b5bf0", mark: "S" },
  { name: "Skyhop", kind: "Flights", line: "Cheap flights in one tap", cta: "Book now", color: "#ff6b4a", mark: "✈" },
  { name: "Packd", kind: "Luggage", line: "The carry-on that fits anywhere", cta: "Shop now", color: "#f59e0b", mark: "P" },
  { name: "Voya", kind: "Travel card", line: "Earn miles on every coffee", cta: "Apply today", color: "#22c55e", mark: "V" },
];

const SCENES = [
  { sky: ["#3b82f6", "#bfdbfe"], title: "Inside the World’s Busiest Airport", dir: 1 },
  { sky: ["#1e1b4b", "#f97316"], title: "Why Supersonic Travel Might Return", dir: -1 },
  { sky: ["#0f172a", "#334155"], title: "How Pilots Land in Zero Visibility", dir: 1 },
  { sky: ["#f472b6", "#fde68a"], title: "The Rise and Fall of the An-225", dir: 1 },
  { sky: ["#0ea5e9", "#a7f3d0"], title: "Why Cargo Airlines Love Alaska", dir: -1 },
];

function Player({ brand, scene, i }) {
  return (
    <div className="sph-player" style={{ "--c": brand.color, "--d": `${-i * 2.3}s` }}>
      <div className="sph-video" style={{ "--s1": scene.sky[0], "--s2": scene.sky[1] }}>
        <span className="sph-cloud sph-cloud--1" />
        <span className="sph-cloud sph-cloud--2" />
        <svg className={`sph-jet${scene.dir < 0 ? " sph-jet--rev" : ""}`} viewBox="0 0 100 40">
          <path d="M4 20 Q4 14 12 14 H80 Q96 14 98 20 Q96 26 80 26 H12 Q4 26 4 20Z" fill="#ffffff" />
          <path d="M44 14 L58 2 H64 L56 14Z M44 26 L58 38 H64 L56 26Z" fill="#e7ebf3" />
          <path d="M8 14 L4 4 H10 L18 14Z" fill="#ffc61a" />
          <path d="M84 16 Q92 16 94 20 H84Z" fill="#1d2b53" />
        </svg>
        <span className="sph-channel"><b>B</b>Beyond Sky</span>
        <div className="sph-ad">
          <span className="sph-ad__tag">Sponsored segment</span>
          <div className="sph-ad__card">
            <span className="sph-ad__mark">{brand.mark}</span>
            <span className="sph-ad__text">
              <strong>{brand.name} <em>{brand.kind}</em></strong>
              <span>{brand.line}</span>
            </span>
            <span className="sph-ad__cta">{brand.cta}</span>
          </div>
        </div>
      </div>
      <div className="sph-controls">
        <div className="sph-track"><span className="sph-track__ad" /><span className="sph-track__played" /></div>
        <div className="sph-meta"><span className="sph-play" /><span className="sph-title">{scene.title}</span></div>
      </div>
    </div>
  );
}

function Row({ offset, reverse }) {
  const items = BRANDS.map((b, k) => {
    const j = (k + offset) % BRANDS.length;
    return { brand: BRANDS[j], scene: SCENES[(k + offset * 2) % SCENES.length], i: k + offset };
  });
  return (
    <div className={`sph-row${reverse ? " sph-row--rev" : ""}`}>
      <div className="sph-track-row">
        {[...items, ...items].map((it, n) => (
          <Player key={n} brand={it.brand} scene={it.scene} i={it.i + n} />
        ))}
      </div>
    </div>
  );
}

export default function SponsorHero() {
  return (
    <section className="sph" aria-labelledby="sph-title">
      <div className="sph-wall" aria-hidden="true">
        <div className="sph-plane">
          <Row offset={0} />
          <Row offset={2} reverse />
          <Row offset={4} />
        </div>
      </div>
      <div className="sph-inner">
        <h1 className="sph-title-main" id="sph-title">Your ad never looked this good.</h1>
      </div>
    </section>
  );
}
