// Yellow band: audience size with a row of simple avatar circles.
const AVATARS = [
  { bg: "#1d2b53", skin: "#f1c27d", shirt: "#4aa8ff", hair: "#111827" },
  { bg: "#ff6b4a", skin: "#8d5524", shirt: "#fff4e0", hair: "#1f130b" },
  { bg: "#4aa8ff", skin: "#e0ac69", shirt: "#1d2b53", hair: "#3b2416" },
  { bg: "#8b5cf6", skin: "#c68642", shirt: "#ffd23f", hair: "#0f0f12" },
];

function Avatar({ bg, skin, shirt, hair }) {
  return (
    <svg className="love__avatar" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={bg} />
      <path d="M10 64c2-13 11-20 22-20s20 7 22 20z" fill={shirt} />
      <circle cx="32" cy="29" r="11" fill={skin} />
      <path d="M21 28c0-8 5-13 11-13s11 5 11 12c-3-3-7-4-11-4s-8 2-11 5z" fill={hair} />
    </svg>
  );
}

export default function CommunityLove() {
  return (
    <section className="love" aria-labelledby="love-title">
      <div className="love__inner">
        <h2 className="love__title" id="love-title">
          50K people <em className="love__accent">love us</em>
        </h2>
        <p className="love__sub">Adding more to this list, every day</p>

        <div className="love__pill" role="img" aria-label="50,000 and more people">
          <div className="love__faces">
            {AVATARS.map((a, i) => (
              <Avatar key={i} {...a} />
            ))}
            <span className="love__count">50K+</span>
          </div>
        </div>
      </div>
    </section>
  );
}
