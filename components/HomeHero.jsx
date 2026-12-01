import HeroScene from "@/components/hero/HeroScene";

// Top of the homepage: animated aviation scene behind a left-aligned headline,
// a short intro line and two buttons.
export default function HomeHero() {
  return (
    <section className="home-hero" id="about" aria-labelledby="home-hero-title">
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
            <span className="home-hero__play" aria-hidden="true">▸</span>
            Watch now
            <span className="home-hero__arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="home-hero__link"
            href="https://www.youtube.com/@BeyondSky-m5e/about"
            target="_blank"
            rel="noopener noreferrer"
          >
            More about us
            <span className="home-hero__arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
