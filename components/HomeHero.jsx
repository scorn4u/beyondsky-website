import HeroScene from "@/components/hero/HeroScene";

// Top of the homepage: animated aviation scene behind a left-aligned headline,
// a short intro line and a Watch now button.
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
            <svg className="home-hero__yt" viewBox="0 0 28 20" aria-hidden="true">
              <defs>
                <mask id="home-hero-yt-cut">
                  <rect width="28" height="20" fill="#fff" />
                  <path d="M11.2 14.3 18.5 10l-7.3-4.3Z" fill="#000" />
                </mask>
              </defs>
              <path mask="url(#home-hero-yt-cut)" d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9Z" fill="#ffffff" />
            </svg>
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
