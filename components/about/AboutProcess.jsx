import TeamScene from "@/components/hero/TeamScene";

// "How a video takes off": the three steps behind every episode, next to the
// animated studio scene (editor, writer, researcher).
const STEPS = [
  { title: "Research", text: "Every story starts with digging: reports, archives, data and route maps." },
  { title: "Script", text: "We turn the facts into a story with a beginning, a twist and an ending worth waiting for." },
  { title: "Animate & edit", text: "Custom animation and careful editing bring it all to life, frame by frame." },
];

export default function AboutProcess() {
  return (
    <section className="ab-process" aria-labelledby="ab-process-title">
      <div className="ab-process__inner">
        <div className="ab-process__media">
          <TeamScene />
        </div>
        <div className="ab-process__copy">
          <p className="ab-eyebrow">How a video takes off</p>
          <h2 className="ab-title" id="ab-process-title">
            Research. Script. <em className="ab-accent">Animate.</em>
          </h2>
          <ol className="ab-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="ab-step">
                <span className="ab-step__num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="ab-step__title">{s.title}</h3>
                  <p className="ab-step__text">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
