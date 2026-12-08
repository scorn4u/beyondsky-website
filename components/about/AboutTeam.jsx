// "The team": round portraits (placeholder silhouettes until photos are added),
// name and role.
const TEAM = [
  { name: "Herel Dsouza", role: "Brand Partnerships Senior Manager", photo: "/assets/team/herel-dsouza-icon.webp" },
  { name: "Hadley Dsouza", role: "Senior Writer" },
  { name: "Rishabh Jain", role: "Senior Editor-in-Chief", photo: "/assets/team/rishabh-jain.webp" },
  { name: "Elliott Sweeney", role: "Narrator", photo: "/assets/team/elliott-sweeney.webp" },
];

function Silhouette() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" fill="#d9dce3" />
      <circle cx="50" cy="40" r="17" fill="#a9afbb" />
      <path d="M18 100 C18 74 32 62 50 62 C68 62 82 74 82 100 Z" fill="#a9afbb" />
    </svg>
  );
}

export default function AboutTeam() {
  return (
    <section className="ab-team" aria-labelledby="ab-team-title">
      <div className="ab-team__inner">
        <h2 className="ab-team__eyebrow" id="ab-team-title">The team</h2>
        <ul className="ab-team__grid">
          {TEAM.map((m) => (
            <li key={m.name} className="ab-member">
              <span className="ab-member__photo">
                {m.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.photo} alt={m.name} width="240" height="240" loading="lazy" decoding="async" />
                ) : (
                  <Silhouette />
                )}
              </span>
              <h3 className="ab-member__name">{m.name}</h3>
              <p className="ab-member__role">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
