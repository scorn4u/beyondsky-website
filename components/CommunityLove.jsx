import PauseOffscreen from "@/components/PauseOffscreen";

// Yellow band: audience headline and a strip of our YouTube videos that
// drifts slowly from left to right. Each thumbnail opens the video.
const VIDEOS = [
  { title: "Why Airlines Are REJECTING Boeing’s Brand-New 777X", img: "/assets/videos/rejecting_777x.webp", url: "https://www.youtube.com/watch?v=Scc1nRqhPo0" },
  { title: "Why Supersonic Travel Might Finally Return After 20 Years", img: "/assets/videos/supersonic_travel.webp", url: "https://www.youtube.com/watch?v=2mBsu8-MxVg" },
  { title: "How One-Day Shipping Actually Works", img: "/assets/videos/overnight_shipping.webp", url: "https://www.youtube.com/watch?v=aY-s7FrUJio" },
  { title: "Why London’s Broken Airport Is IMPOSSIBLE to Fix", img: "/assets/videos/london_airport.webp", url: "https://www.youtube.com/watch?v=3WGcWaqT44E" },
  { title: "The Rise, Fall and Possible Return of the Antonov An-225", img: "/assets/videos/largest_plane.webp", url: "https://www.youtube.com/watch?v=9W4Tbqq7AT8" },
  { title: "Why Flying in America Is Getting More DANGEROUS", img: "/assets/videos/flying_dangerous.webp", url: "https://www.youtube.com/watch?v=zEqwfNwAtKk" },
  { title: "Why Cargo Airlines Are Obsessed With Alaska", img: "/assets/videos/cargo_alaska.webp", url: "https://www.youtube.com/watch?v=kBsatHD39LI" },
  { title: "Why Etihad Is a FAILURE, While Emirates Is a Success", img: "/assets/videos/etihad_emirates.webp", url: "https://www.youtube.com/watch?v=AEDP_ieGen4" },
];

function VideoCard({ video, hidden }) {
  return (
    <a
      className="love__video"
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={video.img}
        alt={hidden ? "" : video.title}
        width="640"
        height="360"
        loading="lazy"
        decoding="async"
      />
      <span className="love__play" aria-hidden="true" />
    </a>
  );
}

export default function CommunityLove() {
  return (
    <section className="love" aria-labelledby="love-title">
      <PauseOffscreen />
      <div className="love__inner">
        <h2 className="love__title" id="love-title">
          Millions of people <em className="love__accent">love us</em>
        </h2>
        <p className="love__sub">Adding more to this list, every day</p>
      </div>

      <div className="love__marquee">
        {/* two copies side by side so the loop is seamless; the second is hidden from screen readers */}
        <div className="love__track">
          {VIDEOS.map((v) => (
            <VideoCard key={v.url} video={v} />
          ))}
          {VIDEOS.map((v) => (
            <VideoCard key={`${v.url}-copy`} video={v} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
