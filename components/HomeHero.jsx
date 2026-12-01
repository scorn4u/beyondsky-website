// Top of the homepage: sunset airport photo with a left-aligned headline,
// a short intro line and two buttons. The photo ends on a clean edge.
export default function HomeHero() {
  return (
    <section className="home-hero" id="about" aria-labelledby="home-hero-title">
      {/* real <img> (not a CSS background) so the browser picks the right size
          for the screen and fetches it first */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="home-hero__bg"
        src="/assets/hero_airport_sunset-1920.webp"
        srcSet="/assets/hero_airport_sunset-960.webp 960w, /assets/hero_airport_sunset-1920.webp 1920w"
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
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
