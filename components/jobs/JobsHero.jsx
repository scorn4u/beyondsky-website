import PauseOffscreen from "@/components/PauseOffscreen";

// Top of the Jobs page: "We are always hiring." over four full-screen scenes
// that fade in one after another on a loop: editor, writer, researcher, narrator.
// All drawn in SVG; the movement is CSS (jh-* in globals.css).

function Person({ x, y, s = 1, hoodie, dark, hair, skin, extra }) {
  // seen from behind, at a desk; (x, y) = centre of the head
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-210 340 Q-205 150 0 120 Q205 150 210 340 Z" fill={hoodie} />
      <path d="M-90 135 Q0 185 90 135" fill="none" stroke={dark} strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="0" cy="100" rx="52" ry="26" fill={skin} opacity="0.85" />
      <ellipse cx="-84" cy="8" rx="13" ry="22" fill={skin} />
      <ellipse cx="84" cy="8" rx="13" ry="22" fill={skin} />
      <circle cx="0" cy="0" r="86" fill={hair} />
      {extra}
    </g>
  );
}

function Editor() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="jh-e-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060a18" /><stop offset="1" stopColor="#0d1530" />
        </linearGradient>
        <radialGradient id="jh-e-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5b8cff" stopOpacity="0.35" /><stop offset="1" stopColor="#5b8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jh-e-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b82f6" /><stop offset="1" stopColor="#bfdbfe" />
        </linearGradient>
        <clipPath id="jh-e-m1"><rect x="760" y="190" width="380" height="230" rx="6" /></clipPath>
        <clipPath id="jh-e-m2"><rect x="1170" y="190" width="380" height="230" rx="6" /></clipPath>
      </defs>
      <rect width="1600" height="900" fill="url(#jh-e-bg)" />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={k * 280 - 40} y="0" width="6" height="560" fill="#111a36" />)}
      <ellipse cx="1150" cy="330" rx="620" ry="360" fill="url(#jh-e-glow)" />
      {/* monitors */}
      <rect x="750" y="180" width="400" height="250" rx="12" fill="#05070d" />
      <rect x="1160" y="180" width="400" height="250" rx="12" fill="#05070d" />
      <g clipPath="url(#jh-e-m1)">
        <rect x="760" y="190" width="380" height="230" fill="#141826" />
        <rect x="770" y="200" width="160" height="90" rx="4" fill="url(#jh-e-sky)" />
        <g fill="#2f6bed">
          <rect x="770" y="310" width="90" height="22" rx="4" /><rect x="866" y="310" width="60" height="22" rx="4" fill="#5b8cff" />
          <rect x="932" y="310" width="120" height="22" rx="4" /><rect x="1058" y="310" width="70" height="22" rx="4" fill="#5b8cff" />
        </g>
        <rect x="800" y="340" width="80" height="16" rx="4" fill="#ffc61a" /><rect x="960" y="340" width="70" height="16" rx="4" fill="#ffc61a" />
        <rect x="770" y="364" width="360" height="34" rx="4" fill="#0f3a27" />
        <path d="M780 381 l8 -10 l8 16 l8 -22 l8 26 l8 -14 l8 8 l8 -18 l8 22 l8 -12 l8 6 l8 -16 l8 20 l8 -10 l8 4 l8 -14 l8 18 l8 -8 l8 10 l8 -20 l8 14 l8 -6 l8 12 l8 -16 l8 8 l8 -4 l8 10 l8 -12 l8 6 l8 -8 l8 14 l8 -10 l8 8 l8 -14 l8 10 l8 -6 l8 4 l8 -10 l8 12 l8 -8 l8 6 l8 -4 l8 8 l8 -6" fill="none" stroke="#22c55e" strokeWidth="2" />
        <g className="jh-playhead"><rect x="772" y="300" width="3" height="105" fill="#ff4d4d" /><path d="M766 298 h15 l-7.5 9z" fill="#ff4d4d" /></g>
      </g>
      <g clipPath="url(#jh-e-m2)">
        <rect x="1170" y="190" width="380" height="230" fill="url(#jh-e-sky)" />
        <ellipse className="jh-drift" cx="1260" cy="250" rx="60" ry="16" fill="#fff" opacity="0.85" />
        <ellipse className="jh-drift jh-drift--slow" cx="1460" cy="350" rx="80" ry="20" fill="#fff" opacity="0.7" />
        <g className="jh-preview-plane">
          <path d="M0 20 Q0 12 10 12 H110 Q130 12 134 20 Q130 28 110 28 H10 Q0 28 0 20Z" fill="#fff" />
          <path d="M56 12 L76 -6 H86 L74 12Z M56 28 L76 46 H86 L74 28Z" fill="#e2e7f0" />
          <path d="M6 12 L0 -2 H8 L20 12Z" fill="#ffc61a" />
        </g>
      </g>
      <rect x="935" y="430" width="30" height="110" fill="#1b2136" /><rect x="1345" y="430" width="30" height="110" fill="#1b2136" />
      {/* desk */}
      <rect x="0" y="540" width="1600" height="360" fill="#2a1d16" />
      <rect x="0" y="540" width="1600" height="14" fill="#3b2a20" />
      <rect x="980" y="580" width="300" height="34" rx="6" fill="#c9ced8" />
      <ellipse className="jh-mouse" cx="1370" cy="596" rx="20" ry="13" fill="#c9ced8" />
      <Person x={1130} y={690} s={1.1} hoodie="#2f6bed" dark="#2556c4" hair="#16110f" skin="#a8704a"
        extra={<g><path d="M-92 10 Q-90 -110 0 -112 Q90 -110 92 10" fill="none" stroke="#262a36" strokeWidth="18" strokeLinecap="round" /><rect x="-112" y="-20" width="34" height="64" rx="14" fill="#323747" /><rect x="78" y="-20" width="34" height="64" rx="14" fill="#323747" /><rect x="84" y="-4" width="20" height="34" rx="8" fill="#ffc61a" /><path d="M-60 -60 Q0 -95 60 -64" fill="none" stroke="#9fc0ff" strokeWidth="5" opacity="0.5" strokeLinecap="round" /></g>} />
    </svg>
  );
}

function Writer() {
  const lines = [380, 340, 400, 260, 370, 300, 390, 220];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="jh-w-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#140c0a" /><stop offset="1" stopColor="#2a1810" />
        </linearGradient>
        <radialGradient id="jh-w-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffb763" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb763" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jh-w-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1033" /><stop offset="1" stopColor="#3a2f5e" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#jh-w-bg)" />
      {/* window with the city at night */}
      <rect x="90" y="90" width="460" height="380" rx="8" fill="url(#jh-w-night)" />
      <circle cx="450" cy="170" r="30" fill="#fff4d6" opacity="0.9" />
      <g fill="#15122a">
        <rect x="100" y="330" width="60" height="140" /><rect x="170" y="290" width="50" height="180" /><rect x="230" y="350" width="70" height="120" />
        <rect x="310" y="270" width="45" height="200" /><rect x="365" y="320" width="80" height="150" /><rect x="455" y="300" width="90" height="170" />
      </g>
      <g fill="#ffd27a">
        {[[115, 350], [130, 380], [185, 310], [200, 360], [250, 370], [322, 300], [330, 350], [385, 340], [410, 390], [470, 320], [500, 360], [520, 410]].map(([x, y], k) => (
          <rect key={k} className="jh-twinkle" style={{ animationDelay: `${k * 0.4}s` }} x={x} y={y} width="7" height="7" />
        ))}
      </g>
      <path d="M90 280 H550 M320 90 V470" stroke="#120b09" strokeWidth="10" />
      <rect x="80" y="80" width="480" height="400" rx="12" fill="none" stroke="#120b09" strokeWidth="18" />
      {/* lamp */}
      <ellipse cx="1330" cy="420" rx="520" ry="380" fill="url(#jh-w-lamp)" />
      <path d="M1420 560 L1400 300 L1330 230" stroke="#3b2a20" strokeWidth="12" fill="none" />
      <path d="M1250 200 L1370 180 L1400 260 L1270 290 Z" fill="#ffc61a" />
      <ellipse cx="1335" cy="560" rx="70" ry="14" fill="#3b2a20" />
      {/* desk, laptop with the script typing itself */}
      <rect x="0" y="560" width="1600" height="340" fill="#5a3b28" />
      <rect x="0" y="560" width="1600" height="14" fill="#6e4a33" />
      <rect x="760" y="250" width="500" height="320" rx="16" fill="#c9cfdb" />
      <rect x="776" y="266" width="468" height="288" rx="6" fill="#fbfbfd" />
      <text x="806" y="312" fontSize="24" fontWeight="700" fill="#1d2340" fontFamily="system-ui, sans-serif">Ep. 49 · Script</text>
      {lines.map((w, i) => (
        <rect key={i} className="jh-line" style={{ animationDelay: `${i * 0.55}s` }} x="806" y={338 + i * 26} width={w} height="10" rx="5" fill="#8e97ab" />
      ))}
      <path d="M730 570 H1290 L1310 594 H710 Z" fill="#aab2c2" />
      {/* notebook, mug */}
      <rect x="1330" y="610" width="200" height="140" rx="8" fill="#f1ebe0" transform="rotate(-8 1430 680)" />
      <path d="M1350 650 h150 M1350 680 h130 M1350 710 h140" stroke="#c9bfae" strokeWidth="4" transform="rotate(-8 1430 680)" />
      <rect x="560" y="580" width="70" height="80" rx="10" fill="#f4f0ea" />
      <path d="M630 600 q30 0 30 25 q0 25 -30 25" fill="none" stroke="#f4f0ea" strokeWidth="10" />
      <path className="jh-steam" d="M580 560 q-12 -24 0 -48 q12 -24 0 -48" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path className="jh-steam jh-steam--late" d="M605 560 q-12 -24 0 -48 q12 -24 0 -48" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <g className="jh-typing"><ellipse cx="930" cy="590" rx="30" ry="18" fill="#8d5a3b" /><ellipse cx="1050" cy="592" rx="30" ry="18" fill="#8d5a3b" /></g>
      <Person x={760} y={700} s={1.05} hoodie="#ff6b4a" dark="#e2522f" hair="#2b1a14" skin="#8d5a3b"
        extra={<g><circle cx="0" cy="-104" r="40" fill="#2b1a14" /><path d="M40 -170 L-24 -112" stroke="#ffc61a" strokeWidth="10" strokeLinecap="round" /><rect x="-34" y="-74" width="68" height="12" rx="6" fill="#ffc61a" /><path d="M60 -50 Q90 0 78 60" fill="none" stroke="#ffd4a0" strokeWidth="6" opacity="0.55" strokeLinecap="round" /></g>} />
    </svg>
  );
}

function Researcher() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="jh-r-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1a1a" /><stop offset="1" stopColor="#13282a" />
        </linearGradient>
        <radialGradient id="jh-r-spot" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff2d0" stopOpacity="0.28" /><stop offset="1" stopColor="#fff2d0" stopOpacity="0" />
        </radialGradient>
        <clipPath id="jh-r-screen"><rect x="994" y="410" width="352" height="196" /></clipPath>
      </defs>
      <rect width="1600" height="900" fill="url(#jh-r-bg)" />
      <ellipse cx="760" cy="300" rx="760" ry="330" fill="url(#jh-r-spot)" />
      {/* evidence board */}
      <rect x="150" y="70" width="1300" height="470" rx="10" fill="#6b4a2f" />
      <rect x="166" y="86" width="1268" height="438" rx="4" fill="#c79a63" />
      {/* map */}
      <rect x="560" y="120" width="420" height="250" fill="#dbeafe" transform="rotate(-2 770 245)" />
      <path d="M590 280 q40 -60 100 -40 q50 10 60 -30 q60 -30 100 10 q30 60 -20 90 q-60 30 -120 10 q-60 30 -120 -40z" fill="#b7dba9" transform="rotate(-2 770 245)" />
      <path className="jh-route" d="M610 300 Q760 120 930 230" fill="none" stroke="#ef5a2f" strokeWidth="6" strokeDasharray="14 10" transform="rotate(-2 770 245)" />
      {/* photos, notes, clippings */}
      {[
        [220, 130, 200, 140, -6, "#2f6bed"], [1060, 120, 210, 150, 5, "#6d44dd"], [240, 330, 180, 130, 4, "#14b8a6"],
        [1120, 330, 190, 140, -4, "#ef5a2f"],
      ].map(([x, y, w, h, r, c], k) => (
        <g key={k} transform={`rotate(${r} ${x + w / 2} ${y + h / 2})`}>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          <rect x={x + 12} y={y + 12} width={w - 24} height={h - 44} fill={c} />
          <path d={`M${x + w * 0.3} ${y + h * 0.42} h${w * 0.4} q${w * 0.08} 0 ${w * 0.1} ${h * 0.05} l-${w * 0.1} ${h * 0.03} h-${w * 0.38} z`} fill="#fff" />
        </g>
      ))}
      {[[470, 150, "#ffe27a"], [460, 400, "#ffb4a2"], [1000, 400, "#b9f0d6"], [1330, 150, "#bfe3ff"], [700, 420, "#ffe27a"]].map(([x, y, c], k) => (
        <g key={k} transform={`rotate(${(k % 2 ? 6 : -5)} ${x + 45} ${y + 45})`}>
          <rect x={x} y={y} width="90" height="90" fill={c} />
          <path d={`M${x + 14} ${y + 30} h60 M${x + 14} ${y + 50} h48 M${x + 14} ${y + 70} h54`} stroke="#7a5a3e" strokeWidth="4" opacity="0.6" />
        </g>
      ))}
      <path className="jh-string" d="M320 140 L515 160 L770 130 L1165 130 L1375 160 M330 340 L505 410 L745 430 L1045 410 L1215 340" fill="none" stroke="#e23d3d" strokeWidth="4" />
      {[[320, 140], [515, 160], [770, 130], [1165, 130], [1375, 160], [330, 340], [505, 410], [745, 430], [1045, 410], [1215, 340]].map(([x, y], k) => (
        <circle key={k} className="jh-pin" style={{ animationDelay: `${k * 0.3}s` }} cx={x} cy={y} r="10" fill="#e23d3d" />
      ))}
      {/* desk, laptop with articles */}
      <rect x="0" y="600" width="1600" height="300" fill="#24302f" />
      <rect x="0" y="600" width="1600" height="12" fill="#304140" />
      <rect x="980" y="380" width="380" height="240" rx="14" fill="#c9cfdb" />
      <rect x="994" y="394" width="352" height="212" rx="5" fill="#fff" />
      <g clipPath="url(#jh-r-screen)"><g className="jh-scroll">
        <rect x="1010" y="410" width="320" height="100" rx="4" fill="#93c5fd" />
        <rect x="1010" y="522" width="250" height="14" rx="4" fill="#1d2340" />
        <rect x="1010" y="546" width="300" height="9" rx="4" fill="#a3abbd" /><rect x="1010" y="562" width="280" height="9" rx="4" fill="#a3abbd" />
        <rect x="1010" y="590" width="320" height="100" rx="4" fill="#bbf7d0" />
        <rect x="1010" y="702" width="230" height="14" rx="4" fill="#1d2340" />
        <rect x="1010" y="726" width="300" height="9" rx="4" fill="#a3abbd" />
      </g></g>
      <rect x="994" y="394" width="352" height="16" fill="#eceff5" />
      <path d="M960 620 H1380 L1398 642 H942 Z" fill="#aab2c2" />
      {/* papers on the desk */}
      <rect x="300" y="650" width="220" height="150" fill="#f4f1ea" transform="rotate(-10 410 725)" />
      <rect x="380" y="640" width="220" height="150" fill="#fbfaf6" transform="rotate(6 490 715)" />
      <Person x={1330} y={760} s={1.05} hoodie="#ffc61a" dark="#e0a400" hair="#3b2418" skin="#e0ab85"
        extra={<g fill="#3b2418"><circle cx="-60" cy="-50" r="34" /><circle cx="-20" cy="-80" r="34" /><circle cx="30" cy="-82" r="34" /><circle cx="70" cy="-50" r="34" /><circle cx="-80" cy="0" r="30" /><path d="M-96 6 L-140 -2" stroke="#1d2340" strokeWidth="7" strokeLinecap="round" /></g>} />
    </svg>
  );
}

function Narrator() {
  const bars = Array.from({ length: 34 }, (_, k) => k);
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="jh-n-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12081f" /><stop offset="1" stopColor="#1f1033" />
        </linearGradient>
        <pattern id="jh-n-foam" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#1a0f2b" />
          <path d="M0 80 L40 0 L80 80 Z" fill="#241540" />
          <path d="M0 0 L40 80 L80 0" fill="none" stroke="#130a20" strokeWidth="3" />
        </pattern>
        <radialGradient id="jh-n-key" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#c084fc" stopOpacity="0.35" /><stop offset="1" stopColor="#c084fc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="jh-n-red" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff3b3b" stopOpacity="0.6" /><stop offset="1" stopColor="#ff3b3b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="jh-n-mic" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a3f4f" /><stop offset="0.5" stopColor="#d6dbe6" /><stop offset="1" stopColor="#3a3f4f" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#jh-n-bg)" />
      <rect width="1600" height="620" fill="url(#jh-n-foam)" opacity="0.9" />
      <ellipse cx="1100" cy="420" rx="560" ry="380" fill="url(#jh-n-key)" />
      {/* ON AIR sign */}
      <g className="jh-onair">
        <ellipse cx="250" cy="150" rx="200" ry="110" fill="url(#jh-n-red)" />
        <rect x="140" y="110" width="220" height="80" rx="12" fill="#2a0a0a" stroke="#ff3b3b" strokeWidth="4" />
        <text x="250" y="164" textAnchor="middle" fontSize="40" fontWeight="800" fill="#ff5a5a" fontFamily="system-ui, sans-serif" letterSpacing="4">ON AIR</text>
      </g>
      {/* boom arm and mic */}
      <path d="M1560 120 L1300 240 L1150 300" stroke="#1b1e27" strokeWidth="18" fill="none" strokeLinecap="round" />
      <circle cx="1300" cy="240" r="16" fill="#2a2e3a" />
      <ellipse cx="1080" cy="410" rx="120" ry="150" fill="none" stroke="#2a2e3a" strokeWidth="10" />
      <rect x="1020" y="270" width="120" height="260" rx="60" fill="url(#jh-n-mic)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d={`M1028 ${300 + k * 18} H1132`} stroke="#5b6172" strokeWidth="3" opacity="0.7" />)}
      <rect x="1060" y="530" width="40" height="70" fill="#2a2e3a" />
      {/* pop filter */}
      <circle cx="900" cy="400" r="110" fill="rgba(20,20,30,0.55)" stroke="#2a2e3a" strokeWidth="10" />
      <circle cx="900" cy="400" r="98" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" strokeDasharray="4 6" />
      <path d="M1010 420 Q1030 470 1060 470" stroke="#2a2e3a" strokeWidth="8" fill="none" />
      {/* desk with the recording screen */}
      <rect x="0" y="620" width="1600" height="280" fill="#0f0a18" />
      <rect x="0" y="620" width="1600" height="12" fill="#1c1430" />
      <rect x="120" y="440" width="520" height="190" rx="14" fill="#07050c" />
      <rect x="134" y="454" width="492" height="162" rx="6" fill="#120c1f" />
      <text x="150" y="486" fontSize="18" fill="#c084fc" fontFamily="monospace">REC  ● 00:04:12</text>
      {bars.map((k) => (
        <rect key={k} className="jh-bar" style={{ animationDelay: `${(k * 137) % 900 / 1000}s` }} x={152 + k * 14} y="510" width="8" height="90" rx="4" fill="#c084fc" />
      ))}
      <Person x={1330} y={600} s={1.15} hoodie="#3b2b5c" dark="#2a1e45" hair="#2a1d17" skin="#c98a5c"
        extra={<g><path d="M-92 10 Q-90 -110 0 -112 Q90 -110 92 10" fill="none" stroke="#1b1e27" strokeWidth="18" strokeLinecap="round" /><rect x="-112" y="-20" width="34" height="64" rx="14" fill="#2a2e3a" /><rect x="78" y="-20" width="34" height="64" rx="14" fill="#2a2e3a" /><path d="M-70 -50 Q-96 0 -84 50" fill="none" stroke="#e0b3ff" strokeWidth="6" opacity="0.5" strokeLinecap="round" /></g>} />
    </svg>
  );
}

const SCENES = [
  { key: "editor", label: "Editor", C: Editor },
  { key: "writer", label: "Writer", C: Writer },
  { key: "researcher", label: "Researcher", C: Researcher },
  { key: "narrator", label: "Narrator", C: Narrator },
];

export default function JobsHero() {
  return (
    <section className="jh" aria-labelledby="jh-title">
      <PauseOffscreen />
      <div className="jh-scenes" aria-hidden="true">
        {SCENES.map(({ key, label, C }, i) => (
          <div key={key} className={`jh-scene jh-scene--${key}`} style={{ "--i": i }}>
            <div className="jh-scene__art"><C /></div>
            <span className="jh-scene__label"><b>0{i + 1}</b>{label}</span>
          </div>
        ))}
      </div>
      <div className="jh-inner">
        <h1 className="jh-title" id="jh-title">We are always hiring.</h1>
      </div>
    </section>
  );
}
