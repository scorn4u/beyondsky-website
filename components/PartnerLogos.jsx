// "We've worked with" strip. Each brand shows its logo if a file is set
// (any colour: CSS turns every logo the same grey), otherwise its name.
// height: logo height on desktop (px), tuned so the four look balanced
const PARTNERS = [
  { name: "NordVPN", logo: "/assets/partners/nordvpn.webp", height: 64 },
  { name: "Incogni", logo: "/assets/partners/incogni.webp", height: 34 },
  { name: "Epidemic Sound", logo: "/assets/partners/epidemic-sound.webp", height: 40 },
  { name: "Skyscanner", logo: "/assets/partners/skyscanner.webp", height: 30 },
];

export default function PartnerLogos() {
  return (
    <section className="partners" aria-labelledby="partners-title">
      <div className="partners__inner">
        <h2 className="partners__title" id="partners-title">
          We’ve worked with
        </h2>
        <ul className="partners__list">
          {PARTNERS.map((p) => (
            <li key={p.name} className="partners__item">
              {p.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="partners__logo"
                  src={p.logo}
                  alt={p.name}
                  style={{ "--logo-h": `${p.height}px` }}
                  decoding="async"
                />
              ) : (
                <span className="partners__name">{p.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
