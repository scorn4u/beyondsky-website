// "Ways to partner": the formats we offer. No prices on purpose; rates on request.
const FORMATS = [
  {
    title: "Integrated segment",
    text: "A custom animated segment written into the story of an episode, so it feels like part of the video rather than an interruption.",
    tag: "Most popular",
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M10 8.5v5l4-2.5z" fill="currentColor" /><path d="M7 20h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
    ),
  },
  {
    title: "Dedicated video",
    text: "A full episode built around your brand, product or industry, told in the same researched, animated style our audience comes for.",
    icon: (
      <svg viewBox="0 0 24 24"><path d="M4 7h11v10H4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="m15 10 5-3v10l-5-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
    ),
  },
  {
    title: "Shorts & Reels",
    text: "Vertical short-form videos for YouTube Shorts and Instagram Reels, made to grab attention in the first few seconds.",
    icon: (
      <svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M11 9.5v5l3.5-2.5z" fill="currentColor" /></svg>
    ),
  },
  {
    title: "Community & social",
    text: "Community posts, Instagram stories, pinned comments and description links to keep your brand in front of our audience between episodes.",
    icon: (
      <svg viewBox="0 0 24 24"><path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8 9h8M8 12h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
    ),
  },
];

export default function SponsorFormats() {
  return (
    <section className="spf" aria-labelledby="spf-title">
      <div className="spf__inner">
        <p className="spf__eyebrow">Ways to partner</p>
        <h2 className="spf__title" id="spf-title">
          Pick the format that fits <em>your brand.</em>
        </h2>
        <ul className="spf__grid">
          {FORMATS.map((f) => (
            <li key={f.title} className="spf__card reveal">
              <span className="spf__icon" aria-hidden="true">{f.icon}</span>
              {f.tag && <span className="spf__tag">{f.tag}</span>}
              <h3 className="spf__name">{f.title}</h3>
              <p className="spf__text">{f.text}</p>
            </li>
          ))}
        </ul>
        <p className="spf__note">
          Rates depend on the format and timing. <a href="#collaborate">Get in touch</a> and we&apos;ll put together a proposal.
        </p>
      </div>
    </section>
  );
}
