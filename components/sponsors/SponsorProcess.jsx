// "How it works": four steps from first message to published video.
const STEPS = [
  { title: "Brief", text: "Tell us about your brand, your goals and what you'd like viewers to do." },
  { title: "Script", text: "We write your segment into the story of an upcoming episode and send it to you for approval." },
  { title: "Animate", text: "Our team designs and animates the segment in the same style as the rest of the video." },
  { title: "Go live", text: "The episode goes out to our audience, and we share how it's performing." },
];

export default function SponsorProcess() {
  return (
    <section className="spp" aria-labelledby="spp-title">
      <div className="spp__inner">
        <p className="spf__eyebrow">How it works</p>
        <h2 className="spf__title" id="spp-title">
          From brief to <em>take-off.</em>
        </h2>
        <ol className="spp__steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="spp__step reveal" style={{ "--i": i }}>
              <span className="spp__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="spp__name">{s.title}</h3>
              <p className="spp__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
