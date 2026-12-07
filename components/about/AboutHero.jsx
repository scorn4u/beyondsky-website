import NightAirportScene from "@/components/about/NightAirportScene";

// Top of the About page: "Born in 2025", centred in the night sky above the
// cinematic airport scenes.
export default function AboutHero() {
  return (
    <section className="ab-hero" aria-labelledby="ab-hero-title">
      <NightAirportScene />
      <div className="ab-hero__inner">
        <div className="ab-hero__copy ab-hero__copy--center">
          <h1 className="ab-hero__title" id="ab-hero-title">
            Born in <em className="ab-accent ab-accent--light">2025</em>
          </h1>
        </div>

      </div>
    </section>
  );
}
