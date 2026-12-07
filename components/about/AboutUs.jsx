import ChannelMock from "@/components/about/ChannelMock";

const CHANNEL = "https://www.youtube.com/@BeyondSky-m5e/videos";

// "About us": the statement on the left, an animated channel page on the right.
export default function AboutUs() {
  return (
    <section className="ab-us" aria-labelledby="ab-us-title">
      <div className="ab-us__inner">
        <div className="ab-us__copy">
          <p className="ab-us__eyebrow" id="ab-us-title">About us</p>
          <p className="ab-us__text">
            At Beyond Sky we explore the fascinating world of aviation through
            well-researched topics covering <span className="ab-us__hl">history</span>,{" "}
            <span className="ab-us__hl">curious facts</span>, and the{" "}
            <span className="ab-us__hl">latest industry trends</span>.
          </p>
          <p className="ab-us__text">
            Our goal is to bring you engaging narratives and beautiful presentations
            that make complex aviation subjects accessible and entertaining.
          </p>
        </div>

        <div className="ab-us__side">
          <a className="ab-us__pill" href={CHANNEL} target="_blank" rel="noopener noreferrer">
            <svg className="ab-us__yt" viewBox="0 0 28 20" aria-hidden="true">
              <path d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9Z" fill="#ff0000" />
              <path d="M11.2 14.3 18.5 10l-7.3-4.3Z" fill="#ffffff" />
            </svg>
            <span>Beyond Sky on YouTube</span>
            <span aria-hidden="true">↗</span>
          </a>
          <ChannelMock />
        </div>
      </div>
    </section>
  );
}
