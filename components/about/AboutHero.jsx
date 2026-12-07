import { Cloud, Globe, Plane, Sparkle } from "@/components/hero/AviationObjects";

// Top of the About page: the "This is Beyond Sky" statement next to a big,
// playful boarding pass, with a few floating aviation objects around it.
export default function AboutHero() {
  return (
    <section className="ab-hero" aria-labelledby="ab-hero-title">
      <div className="ab-hero__inner">
        <div className="ab-hero__copy">
          <p className="ab-eyebrow ab-eyebrow--light">About us</p>
          <h1 className="ab-hero__title" id="ab-hero-title">
            This is Beyond <em className="ab-accent ab-accent--light">Sky.</em>
          </h1>
          <p className="ab-hero__lead">
            We explore the fascinating world of aviation, from history and curious facts
            to the latest trends, with engaging stories and animation that make complex
            topics easy to enjoy.
          </p>
        </div>

        <div className="ab-hero__art" aria-hidden="true">
          <div className="ab-float ab-float--cloud"><Cloud u="abc" /></div>
          <div className="ab-float ab-float--globe"><Globe u="abg" /></div>
          <div className="ab-float ab-float--plane"><Plane u="abp" tail="#ffc61a" stripe="#ff6b4a" /></div>
          <div className="ab-float ab-float--spark"><Sparkle /></div>

          <div className="ab-pass">
            <div className="ab-pass__main">
              <div className="ab-pass__top">
                <span className="ab-pass__brand">Beyond Sky</span>
                <span className="ab-pass__kind">Boarding pass</span>
              </div>
              <div className="ab-pass__route">
                <div>
                  <span className="ab-pass__label">From</span>
                  <strong className="ab-pass__code">CUR</strong>
                  <span className="ab-pass__city">Curious</span>
                </div>
                <svg className="ab-pass__plane" viewBox="0 0 64 24">
                  <path d="M2 12 H24" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M28 12 Q28 9 32 9 H52 Q60 9 62 12 Q60 15 52 15 H32 Q28 15 28 12Z M42 9 L49 2 H52 L48 9Z M42 15 L49 22 H52 L48 15Z" fill="currentColor" />
                </svg>
                <div className="ab-pass__to">
                  <span className="ab-pass__label">To</span>
                  <strong className="ab-pass__code">SKY</strong>
                  <span className="ab-pass__city">Beyond Sky</span>
                </div>
              </div>
              <div className="ab-pass__details">
                <div><span className="ab-pass__label">Passenger</span><b>You</b></div>
                <div><span className="ab-pass__label">Seat</span><b>Front row</b></div>
                <div><span className="ab-pass__label">Gate</span><b>YouTube</b></div>
              </div>
            </div>
            <div className="ab-pass__stub">
              <span className="ab-pass__label">Boarding</span>
              <b>Now</b>
              <span className="ab-pass__barcode" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
