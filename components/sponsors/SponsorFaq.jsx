// Sponsors FAQ. Simple expandable questions.
const FAQ = [
  {
    q: "Do we get to review the segment before it goes live?",
    a: "Yes. You approve the script first, then see the finished segment before the episode is published.",
  },
  {
    q: "How long does a partnership take?",
    a: "It depends on the format and our upload schedule. Once we know what you have in mind, we'll share a clear timeline.",
  },
  {
    q: "What kind of brands do you work with?",
    a: "Brands our audience will genuinely find useful, such as travel, tech, apps, finance and education. We only promote products we're comfortable recommending.",
  },
  {
    q: "Can you guarantee a number of views?",
    a: "No honest creator can guarantee views, but we're happy to share how our recent videos have performed so you know what to expect.",
  },
  {
    q: "Do you offer category exclusivity?",
    a: "We can discuss it. Tell us what you need in your message and we'll include it in the proposal.",
  },
];

export default function SponsorFaq() {
  return (
    <section className="spq" aria-labelledby="spq-title">
      <div className="spq__inner">
        <p className="spf__eyebrow">FAQ</p>
        <h2 className="spf__title" id="spq-title">Questions brands <em>ask us.</em></h2>
        <div className="spq__list">
          {FAQ.map((f) => (
            <details key={f.q} className="spq__item">
              <summary className="spq__q">
                {f.q}
                <span className="spq__icon" aria-hidden="true" />
              </summary>
              <p className="spq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
