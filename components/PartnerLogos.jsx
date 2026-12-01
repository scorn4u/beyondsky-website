// "We've worked with" strip. Each brand shows its logo if a file is set
// (any colour: CSS turns every logo the same grey), otherwise its name.
const PARTNERS = [
  { name: "NordVPN", logo: null },
  { name: "Incogni", logo: null },
  { name: "Epidemic Sound", logo: null },
  { name: "Skyscanner", logo: null },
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
                <img className="partners__logo" src={p.logo} alt={p.name} />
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
