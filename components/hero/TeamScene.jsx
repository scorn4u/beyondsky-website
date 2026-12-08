import PauseOffscreen from "@/components/PauseOffscreen";

// "Working for Beyond Sky" illustration: a looping studio scene seen from behind
// the team. An editor cuts a video on two monitors, a writer types a script on
// her laptop and a researcher scrolls through articles and route maps.
// Everything is one 600x400 SVG; the movement is plain CSS (see globals.css, ts-*).

const SCRIPT_LINES = [
  { y: 189, w: 88 },
  { y: 196, w: 80 },
  { y: 203, w: 92 },
  { y: 210, w: 58 },
  { y: 221, w: 86 },
  { y: 228, w: 70 },
];

const CITY = [
  [188, 118, 16, 32], [206, 104, 14, 46], [222, 122, 20, 28], [244, 96, 12, 54],
  [258, 112, 22, 38], [284, 120, 14, 30], [302, 100, 18, 50], [322, 116, 16, 34],
  [340, 92, 12, 58], [354, 110, 24, 40], [380, 120, 14, 30], [396, 104, 20, 46],
];

const LIGHTS = [
  [192, 124], [210, 112], [212, 130], [226, 128], [247, 104], [248, 120], [262, 118],
  [270, 130], [306, 108], [310, 124], [326, 122], [343, 100], [344, 118], [358, 116],
  [366, 128], [384, 126], [400, 110], [406, 126],
];

function Room() {
  return (
    <g>
      <rect width="600" height="400" fill="url(#ts-wall)" />

      {/* neon sign */}
      <g className="ts-neon" filter="url(#ts-glow)">
        <rect x="38" y="34" width="104" height="40" rx="10" fill="none" stroke="#ffc61a" strokeWidth="2" />
        <text className="ts-neon__text" x="90" y="59" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffe27a" letterSpacing="1.6">
          BEYOND SKY
        </text>
      </g>

      {/* window: dusk sky over the city, planes passing */}
      <g clipPath="url(#ts-win)">
        <rect x="180" y="24" width="240" height="126" fill="url(#ts-dusk)" />
        <circle cx="372" cy="58" r="9" fill="#fff1c9" opacity="0.9" />
        <g className="ts-win-plane">
          <path d="M0 4 Q0 2 3 2 H18 Q23 2 24 4 Q23 6 18 6 H3 Q0 6 0 4Z" fill="#2a2548" />
          <path d="M9 2 L14 -3 H16 L13 2Z M9 6 L14 11 H16 L13 6Z" fill="#2a2548" />
          <circle className="ts-blink" cx="1" cy="4" r="1.3" fill="#ff5a5a" />
        </g>
        <g fill="#231f3f">
          {CITY.map(([x, y, w, h]) => (
            <rect key={x} x={x} y={y} width={w} height={h} />
          ))}
        </g>
        <g fill="#ffd77a">
          {LIGHTS.map(([x, y], i) => (
            <rect key={i} className="ts-twinkle" style={{ "--d": `${(i * 0.73) % 4}s` }} x={x} y={y} width="3" height="3" />
          ))}
        </g>
      </g>
      <g fill="none" stroke="#151227" strokeWidth="6">
        <rect x="180" y="24" width="240" height="126" rx="2" />
        <path d="M300 24 V150 M180 88 H420" strokeWidth="4" />
      </g>

      {/* research board */}
      <rect x="448" y="30" width="136" height="116" rx="5" fill="#6e4a30" />
      <rect x="454" y="36" width="124" height="104" rx="2" fill="#c99a62" />
      <g>
        <rect x="462" y="44" width="30" height="26" fill="#ffe27a" transform="rotate(-6 477 57)" />
        <rect x="506" y="42" width="34" height="24" fill="#bfe3ff" transform="rotate(4 523 54)" />
        <rect x="548" y="48" width="24" height="28" fill="#ffb4a2" transform="rotate(7 560 62)" />
        <rect x="466" y="94" width="40" height="30" fill="#ffffff" transform="rotate(3 486 109)" />
        <path d="M470 116 Q480 100 498 104" fill="none" stroke="#2f6bed" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="522" y="88" width="28" height="26" fill="#b9f0d6" transform="rotate(-5 536 101)" />
        <rect x="556" y="100" width="18" height="30" fill="#ffe27a" transform="rotate(5 565 115)" />
        <g stroke="#7a5a3e" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
          <path d="M468 52 h16 M468 58 h12 M512 50 h20 M512 56 h14 M552 56 h12 M528 96 h14 M528 102 h10" />
        </g>
        <path d="M477 46 L523 44 L560 50 M486 96 L536 90 L565 102" fill="none" stroke="#e23d3d" strokeWidth="1.1" />
        <g fill="#e23d3d">
          <circle cx="477" cy="46" r="2.4" /><circle cx="523" cy="44" r="2.4" /><circle cx="560" cy="50" r="2.4" />
          <circle cx="486" cy="96" r="2.4" /><circle cx="536" cy="90" r="2.4" /><circle cx="565" cy="102" r="2.4" />
        </g>
      </g>

      {/* desk */}
      <rect x="0" y="238" width="600" height="30" fill="#b9845a" />
      <rect x="0" y="268" width="600" height="6" fill="#d29c6f" />
      <rect x="0" y="274" width="600" height="126" fill="#5e3f2b" />
    </g>
  );
}

function EditorStation() {
  return (
    <g>
      <ellipse cx="143" cy="160" rx="150" ry="90" fill="url(#ts-screenglow)" />
      {/* stands */}
      <g fill="#262938">
        <rect x="80" y="192" width="10" height="46" />
        <rect x="196" y="192" width="10" height="46" />
      </g>
      <g fill="#1c1f2b">
        <ellipse cx="85" cy="240" rx="22" ry="4" />
        <ellipse cx="201" cy="240" rx="22" ry="4" />
      </g>

      {/* monitor 1: the cut playing back */}
      <rect x="30" y="104" width="110" height="90" rx="5" fill="#0f111a" />
      <g clipPath="url(#ts-m1)">
        <rect x="34" y="108" width="102" height="72" fill="url(#ts-m1sky)" />
        <ellipse className="ts-cloud" cx="60" cy="130" rx="16" ry="5" fill="#ffffff" opacity="0.85" />
        <ellipse className="ts-cloud ts-cloud--slow" cx="112" cy="160" rx="20" ry="6" fill="#ffffff" opacity="0.7" />
        <g className="ts-m1-plane">
          <path d="M0 8 Q0 5 5 5 H38 Q46 5 48 8 Q46 11 38 11 H5 Q0 11 0 8Z" fill="#ffffff" />
          <path d="M20 5 L28 -2 H32 L27 5Z M20 11 L28 18 H32 L27 11Z" fill="#dfe5f0" />
          <path d="M3 5 L0 -1 H4 L9 5Z" fill="#ffc61a" />
        </g>
        <rect x="34" y="180" width="102" height="10" fill="#0b0d14" />
        <rect x="40" y="184" width="90" height="2" rx="1" fill="#3a3f52" />
        <rect className="ts-m1-progress" x="40" y="184" width="90" height="2" rx="1" fill="#ff4d4d" />
      </g>

      {/* monitor 2: the editing timeline */}
      <rect x="146" y="104" width="110" height="90" rx="5" fill="#0f111a" />
      <g clipPath="url(#ts-m2)">
        <rect x="150" y="108" width="102" height="82" fill="#171a26" />
        <g>
          <rect x="154" y="112" width="12" height="9" rx="1.5" fill="#2f6bed" />
          <rect x="168" y="112" width="12" height="9" rx="1.5" fill="#ef5a2f" />
          <rect x="154" y="123" width="12" height="9" rx="1.5" fill="#6d44dd" />
          <rect x="168" y="123" width="12" height="9" rx="1.5" fill="#14b8a6" />
          <rect x="154" y="134" width="12" height="9" rx="1.5" fill="#ffc61a" />
        </g>
        <rect x="186" y="112" width="62" height="32" rx="2" fill="url(#ts-m1sky)" />
        <path d="M206 128 h18 q4 0 5 2 l-5 1.5 h-16z" fill="#ffffff" />
        <rect x="150" y="148" width="102" height="42" fill="#10121b" />
        <path d="M154 151 H250" stroke="#2c3042" strokeWidth="1" strokeDasharray="1 5" />
        <g>
          <rect x="154" y="155" width="26" height="8" rx="1.5" fill="#2f6bed" />
          <rect x="182" y="155" width="18" height="8" rx="1.5" fill="#5b8cff" />
          <rect x="202" y="155" width="30" height="8" rx="1.5" fill="#2f6bed" />
          <rect x="234" y="155" width="16" height="8" rx="1.5" fill="#5b8cff" />
          <rect x="166" y="166" width="22" height="6" rx="1.5" fill="#ffc61a" />
          <rect x="214" y="166" width="20" height="6" rx="1.5" fill="#ffc61a" />
          <rect x="154" y="175" width="96" height="10" rx="1.5" fill="#123d2a" />
          <path
            d="M156 180 v-2 v4 M160 180 v-3 v6 M164 180 v-1 v2 M168 180 v-4 v8 M172 180 v-2 v4 M176 180 v-3 v6 M180 180 v-1 v2 M184 180 v-4 v8 M188 180 v-2 v4 M192 180 v-3 v6 M196 180 v-2 v4 M200 180 v-4 v8 M204 180 v-1 v2 M208 180 v-3 v6 M212 180 v-2 v4 M216 180 v-4 v8 M220 180 v-2 v4 M224 180 v-3 v6 M228 180 v-1 v2 M232 180 v-4 v8 M236 180 v-2 v4 M240 180 v-3 v6 M244 180 v-2 v4 M248 180 v-1 v2"
            stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"
          />
        </g>
        <g className="ts-playhead">
          <path d="M152 149 h5 l-2.5 3z" fill="#ff4d4d" />
          <rect x="154" y="151" width="1" height="38" fill="#ff4d4d" />
        </g>
      </g>

      {/* keyboard, mouse, coffee */}
      <rect x="96" y="248" width="92" height="9" rx="2" fill="#d8dce6" />
      <g className="ts-mouse">
        <ellipse cx="226" cy="252" rx="6" ry="4.5" fill="#d8dce6" />
      </g>
      <g>
        <rect x="12" y="236" width="15" height="17" rx="3" fill="#ffffff" />
        <path d="M27 240 q6 0 6 5 q0 5 -6 5" fill="none" stroke="#ffffff" strokeWidth="2.4" />
        <path className="ts-steam" d="M17 230 q-3 -5 0 -10 q3 -5 0 -10" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        <path className="ts-steam ts-steam--late" d="M22 230 q-3 -5 0 -10 q3 -5 0 -10" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </g>
  );
}

function WriterStation() {
  return (
    <g>
      <ellipse cx="362" cy="200" rx="110" ry="80" fill="url(#ts-screenglow)" />
      {/* little plant */}
      <g>
        <path d="M272 226 q-12 -16 -4 -32 q8 12 4 32Z M272 226 q2 -22 16 -30 q2 18 -16 30Z M272 226 q-16 -6 -24 -20 q16 0 24 20Z" fill="#3fae6a" />
        <path d="M262 224 h20 l-3 16 h-14z" fill="#e8e3da" />
      </g>
      {/* laptop */}
      <rect x="306" y="158" width="112" height="82" rx="6" fill="#c9cfdb" />
      <rect x="311" y="163" width="102" height="73" rx="2" fill="#fbfbfd" />
      <rect x="311" y="163" width="102" height="8" rx="2" fill="#eceff5" />
      <g fill="#c4cad6">
        <circle cx="316" cy="167" r="1.4" /><circle cx="320" cy="167" r="1.4" /><circle cx="324" cy="167" r="1.4" />
      </g>
      <text className="ts-doc-title" x="318" y="182" fontSize="6.2" fontWeight="700" fill="#1d2340">
        Ep. 48 · Script
      </text>
      <rect x="316" y="217" width="40" height="5" rx="1" fill="#fff1b8" className="ts-hl" />
      {SCRIPT_LINES.map((l, i) => (
        <rect key={i} className={`ts-line ts-line--${i}`} x="318" y={l.y - 1.5} width={l.w} height="3" rx="1.5" fill="#8e97ab" />
      ))}
      <path d="M300 240 H424 L429 248 Q429 250 426 250 H298 Q295 250 295 248 Z" fill="#aab2c2" />
      <rect x="348" y="240" width="28" height="3" rx="1.5" fill="#8b93a6" />
    </g>
  );
}

function ResearchStation() {
  return (
    <g>
      <ellipse cx="500" cy="200" rx="110" ry="80" fill="url(#ts-screenglow)" />
      <rect x="446" y="158" width="112" height="82" rx="6" fill="#c9cfdb" />
      <rect x="451" y="163" width="102" height="73" rx="2" fill="#ffffff" />
      <g clipPath="url(#ts-r)">
        <g className="ts-scroll">
          {/* article with a hero photo */}
          <rect x="456" y="175" width="92" height="30" rx="2" fill="url(#ts-m1sky)" />
          <path d="M486 192 h26 q6 0 7 3 l-7 2 h-24z M498 192 l8 -7 h3 l-4 7z" fill="#ffffff" />
          <rect x="456" y="209" width="72" height="4" rx="1" fill="#1d2340" />
          <rect x="456" y="217" width="88" height="2.4" rx="1" fill="#a3abbd" />
          <rect x="456" y="222" width="80" height="2.4" rx="1" fill="#a3abbd" />
          <rect x="455" y="226" width="62" height="4.4" rx="1" fill="#ffe27a" className="ts-hl" />
          <rect x="456" y="227" width="84" height="2.4" rx="1" fill="#a3abbd" />
          {/* route map */}
          <rect x="456" y="236" width="92" height="34" rx="2" fill="#dbeafe" />
          <path d="M462 262 q8 -14 22 -12 q10 2 14 -6 q10 -4 18 4 q4 10 -6 14z M520 246 q10 -6 22 0 q4 8 -6 14 q-12 2 -16 -6z" fill="#b7d9a8" />
          <path d="M470 258 Q500 232 538 252" fill="none" stroke="#ef5a2f" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="470" cy="258" r="2.2" fill="#ef5a2f" />
          <circle cx="538" cy="252" r="2.2" fill="#ef5a2f" />
          <rect x="456" y="275" width="86" height="2.4" rx="1" fill="#a3abbd" />
          <rect x="456" y="280" width="74" height="2.4" rx="1" fill="#a3abbd" />
          <rect x="456" y="285" width="80" height="2.4" rx="1" fill="#a3abbd" />
          {/* chart */}
          <rect x="456" y="292" width="92" height="30" rx="2" fill="#f2f4f8" />
          <g fill="#2f6bed">
            <rect x="464" y="310" width="8" height="8" /><rect x="476" y="305" width="8" height="13" />
            <rect x="488" y="300" width="8" height="18" /><rect x="500" y="303" width="8" height="15" />
            <rect x="512" y="297" width="8" height="21" />
          </g>
          <rect x="524" y="295" width="8" height="23" fill="#ffc61a" />
          <rect x="456" y="327" width="70" height="4" rx="1" fill="#1d2340" />
          <rect x="456" y="334" width="88" height="2.4" rx="1" fill="#a3abbd" />
          <rect x="456" y="339" width="66" height="2.4" rx="1" fill="#a3abbd" />
        </g>
      </g>
      {/* browser bar stays put on top */}
      <rect x="451" y="163" width="102" height="9" rx="2" fill="#eceff5" />
      <rect x="470" y="165" width="66" height="5" rx="2.5" fill="#ffffff" />
      <g fill="#c4cad6">
        <circle cx="456" cy="167.5" r="1.4" /><circle cx="460" cy="167.5" r="1.4" /><circle cx="464" cy="167.5" r="1.4" />
      </g>
      <path d="M440 240 H564 L569 248 Q569 250 566 250 H438 Q435 250 435 248 Z" fill="#aab2c2" />
      <rect x="488" y="240" width="28" height="3" rx="1.5" fill="#8b93a6" />
    </g>
  );
}

function Editor() {
  return (
    <g>
      <path d="M100 330 Q96 290 128 256" fill="none" stroke="#2556c4" strokeWidth="19" strokeLinecap="round" />
      <path d="M186 330 Q214 296 222 262" fill="none" stroke="#2556c4" strokeWidth="19" strokeLinecap="round" />
      <g className="ts-mouse">
        <ellipse cx="225" cy="255" rx="9" ry="6" fill="#c98a5c" />
      </g>
      <g transform="translate(0 -14)">
      <path d="M72 430 L73 400 Q74 326 143 314 Q212 326 214 400 L214 430 Z" fill="#2f6bed" />
      <path d="M110 320 Q143 344 176 320" fill="none" stroke="#2556c4" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="143" cy="304" rx="20" ry="10" fill="#a8704a" />
      <g className="ts-head ts-head--editor">
        <circle cx="143" cy="268" r="31" fill="#1c1714" />
        <path d="M118 250 Q140 236 168 248" fill="none" stroke="#2e2420" strokeWidth="4" strokeLinecap="round" />
        <path d="M110 264 Q112 224 143 222 Q174 224 176 264" fill="none" stroke="#2b2e3b" strokeWidth="7" strokeLinecap="round" />
        <rect x="102" y="254" width="13" height="26" rx="6" fill="#3a3e50" />
        <rect x="171" y="254" width="13" height="26" rx="6" fill="#3a3e50" />
        <rect x="174" y="260" width="7" height="14" rx="3" fill="#ffc61a" />
        <path d="M128 240 Q143 232 160 238" fill="none" stroke="#cfe0ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      </g>
      {/* gaming chair */}
      <rect x="92" y="334" width="102" height="100" rx="20" fill="#1b1d27" />
      <rect x="112" y="340" width="8" height="94" rx="4" fill="#ffc61a" />
      <rect x="166" y="340" width="8" height="94" rx="4" fill="#ffc61a" />
      </g>
    </g>
  );
}

function Writer() {
  return (
    <g>
      <path d="M254 332 Q282 290 334 254" fill="none" stroke="#e2522f" strokeWidth="17" strokeLinecap="round" />
      <path d="M308 332 Q348 298 364 258" fill="none" stroke="#e2522f" strokeWidth="17" strokeLinecap="round" />
      <g className="ts-type ts-type--l">
        <ellipse cx="338" cy="250" rx="8" ry="5.5" fill="#8d5a3b" />
      </g>
      <g className="ts-type ts-type--r">
        <ellipse cx="368" cy="251" rx="8" ry="5.5" fill="#8d5a3b" />
      </g>
      <g transform="translate(0 -14)">
        <path d="M214 430 L214 400 Q216 330 280 318 Q344 330 348 400 L348 430 Z" fill="#ff6b4a" />
      <path d="M254 324 Q280 342 306 324" fill="none" stroke="#e2522f" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="280" cy="306" rx="17" ry="9" fill="#734528" />
      <g className="ts-head ts-head--writer">
        <ellipse cx="251" cy="274" rx="5" ry="8" fill="#8d5a3b" />
        <ellipse cx="309" cy="274" rx="5" ry="8" fill="#8d5a3b" />
        <circle cx="280" cy="270" r="29" fill="#2b1a14" />
        <path d="M262 246 Q280 260 298 246" fill="none" stroke="#3d2820" strokeWidth="3" strokeLinecap="round" />
        <path d="M292 220 L276 236" stroke="#ffc61a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="280" cy="232" r="13" fill="#2b1a14" />
        <rect x="270" y="242" width="20" height="4" rx="2" fill="#ffc61a" />
        <path d="M296 248 Q308 262 306 278" fill="none" stroke="#cfe0ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      </g>
      <rect x="236" y="340" width="88" height="94" rx="16" fill="#2a2d3d" />
      </g>
    </g>
  );
}

function Researcher() {
  return (
    <g transform="translate(-8 0)">
      <path d="M536 334 Q514 296 508 258" fill="none" stroke="#e0a400" strokeWidth="17" strokeLinecap="round" />
      <g className="ts-swipe">
        <ellipse cx="506" cy="252" rx="8" ry="5.5" fill="#e0ab85" />
      </g>
      <g transform="translate(0 -14)">
        <path d="M512 430 L512 400 Q514 332 578 320 Q642 332 646 400 L646 430 Z" fill="#ffc61a" />
      <path d="M552 326 Q578 344 604 326" fill="none" stroke="#e0a400" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="578" cy="308" rx="17" ry="9" fill="#c98f6a" />
      <g className="ts-head ts-head--researcher">
        <ellipse cx="549" cy="276" rx="5" ry="8" fill="#e0ab85" />
        <circle cx="578" cy="272" r="28" fill="#3b2418" />
        <g fill="#3b2418">
          <circle cx="556" cy="256" r="9" /><circle cx="566" cy="246" r="9" /><circle cx="580" cy="242" r="9" />
          <circle cx="594" cy="247" r="9" /><circle cx="602" cy="258" r="9" /><circle cx="553" cy="270" r="8" />
        </g>
        <path d="M543 274 L532 271" stroke="#1d2340" strokeWidth="2" strokeLinecap="round" />
        <path d="M552 246 Q544 262 550 284" fill="none" stroke="#cfe0ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      </g>
      <rect x="532" y="342" width="90" height="92" rx="16" fill="#2a2d3d" />
      </g>
    </g>
  );
}

export default function TeamScene() {
  return (
    <div
      className="ts"
      role="img"
      aria-label="The Beyond Sky team at work in the studio: an editor cutting a video on two monitors, a writer typing a script on her laptop and a researcher reading articles and route maps"
    >
      <PauseOffscreen />
      <svg className="ts-svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ts-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b2550" />
            <stop offset="1" stopColor="#1a1633" />
          </linearGradient>
          <linearGradient id="ts-dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a4590" />
            <stop offset="0.55" stopColor="#d9708a" />
            <stop offset="1" stopColor="#ffb27a" />
          </linearGradient>
          <linearGradient id="ts-m1sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4f9dff" />
            <stop offset="1" stopColor="#cfe7ff" />
          </linearGradient>
          <radialGradient id="ts-screenglow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#bcd6ff" stopOpacity="0.28" />
            <stop offset="1" stopColor="#bcd6ff" stopOpacity="0" />
          </radialGradient>
          <filter id="ts-glow" x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="ts-win"><rect x="180" y="24" width="240" height="126" /></clipPath>
          <clipPath id="ts-m1"><rect x="34" y="108" width="102" height="82" rx="2" /></clipPath>
          <clipPath id="ts-m2"><rect x="150" y="108" width="102" height="82" rx="2" /></clipPath>
          <clipPath id="ts-r"><rect x="451" y="172" width="102" height="64" /></clipPath>
        </defs>

        <Room />
        <EditorStation />
        <WriterStation />
        <ResearchStation />
        <Editor />
        <Writer />
        <Researcher />
      </svg>
    </div>
  );
}
