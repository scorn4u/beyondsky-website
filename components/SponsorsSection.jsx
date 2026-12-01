import SponsorScene from "@/components/hero/SponsorScene";

// Sponsors pitch: text on the left, animated laptop-at-the-gate illustration on the right.
export default function SponsorsSection() {
  return (
    <section className="sponsors" id="sponsors" aria-labelledby="sponsors-title">
      <div className="sponsors__inner">
        <div className="sponsors__copy">
          <p className="sponsors__eyebrow">For sponsors</p>
          <h2 className="sponsors__title" id="sponsors-title">
            Your ad never looked <em className="sponsors__accent">this good.</em>
          </h2>
          <p className="sponsors__text">
            Every sponsor segment is custom-made, animated, and designed to be part of
            the video itself by being directly written into the narrative. This makes our
            partnerships truly native.
          </p>
          <a
            className="sponsors__link"
            href="mailto:business@beyondsky.media?subject=Partnership%20with%20Beyond%20Sky"
          >
            Discuss a partnership
          </a>
        </div>

        <div className="sponsors__media">
          <SponsorScene />
        </div>
      </div>
    </section>
  );
}
