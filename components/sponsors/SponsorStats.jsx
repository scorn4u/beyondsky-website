import { STATS } from "@/lib/siteData";

// Yellow band with the channel's headline numbers.
export default function SponsorStats() {
  return (
    <section className="spn" aria-label="Channel numbers">
      <ul className="spn__list">
        {STATS.map((s) => (
          <li key={s.label} className="spn__item reveal">
            <strong className="spn__value">{s.value}</strong>
            <span className="spn__label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
