import HeroScene from "@/components/hero/HeroScene";
import PauseOffscreen from "@/components/PauseOffscreen";

// Top of the homepage: animated aviation scene behind a left-aligned headline,
// a short intro line and a Watch now button.
export default function HomeHero() {
  return (
    <section className="home-hero" id="about" aria-labelledby="home-hero-title">
      <PauseOffscreen />
      <HeroScene />
      <div className="home-hero__inner">
        <h1 className="home-hero__title" id="home-hero-title">
          Stories from <br />
          the <em className="home-hero__accent">skies.</em>
        </h1>

        <p className="home-hero__lead">
          The history, the engineering, the curious facts and the latest trends.
          Aviation stories with animation that make complex topics easy to enjoy.
        </p>

        <div className="home-hero__actions">
          <a
            className="home-hero__btn"
            href="https://www.youtube.com/@BeyondSky-m5e/videos"
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch now
            <span className="home-hero__circle" aria-hidden="true">
              <svg viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
