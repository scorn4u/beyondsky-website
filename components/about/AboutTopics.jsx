import { Camera, Plane, PlaneWindow, RouteMap } from "@/components/hero/AviationObjects";

// "What we cover": the four kinds of stories the channel tells.
const TOPICS = [
  {
    title: "History",
    text: "How flying began, the aircraft that changed everything and the people behind them.",
    color: "#2f6bed",
    Icon: Camera,
  },
  {
    title: "Engineering",
    text: "What keeps a giant jet in the air, explained without the jargon.",
    color: "#ef5a2f",
    Icon: Plane,
    props: { tail: "#ffc61a", stripe: "#2f6bed" },
  },
  {
    title: "Curious facts",
    text: "The odd, surprising details most passengers never notice.",
    color: "#6d44dd",
    Icon: PlaneWindow,
  },
  {
    title: "Latest trends",
    text: "New aircraft, new routes and where the industry is heading next.",
    color: "#ffc61a",
    Icon: RouteMap,
  },
];

export default function AboutTopics() {
  return (
    <section className="ab-topics" aria-labelledby="ab-topics-title">
      <div className="ab-topics__inner">
        <div className="ab-head">
          <p className="ab-eyebrow">What we cover</p>
          <h2 className="ab-title" id="ab-topics-title">
            Four kinds of stories, <em className="ab-accent">one obsession.</em>
          </h2>
        </div>
        <ul className="ab-topics__grid">
          {TOPICS.map(({ title, text, color, Icon, props }, i) => (
            <li key={title} className="ab-topic">
              <span className="ab-topic__icon" style={{ "--c": color }} aria-hidden="true">
                <Icon u={`abt${i}`} {...(props || {})} />
              </span>
              <h3 className="ab-topic__title">{title}</h3>
              <p className="ab-topic__text">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
