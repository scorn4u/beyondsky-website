import NightAirportScene from "@/components/about/NightAirportScene";

// Top of the About page: the "This is Beyond Sky" statement over a cinematic
// night-airport scene with a jet taking off.
export default function AboutHero() {
  return (
    <section className="ab-hero" aria-labelledby="ab-hero-title">
      <NightAirportScene />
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

      </div>
      <p className="ab-hero__credit">
        Aircraft model:{" "}
        <a href="https://sketchfab.com/3d-models/airbus-a320-f65582ef4c9d4055bf6117aeee35b5a4" target="_blank" rel="noopener noreferrer">
          “Airbus A320” by OUTPISTON
        </a>{" "}
        (CC BY-NC-SA 4.0), repainted
      </p>
    </section>
  );
}
