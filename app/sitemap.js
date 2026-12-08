const BASE = "https://www.beyondsky.media";

export default function sitemap() {
  const pages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/sponsors", priority: 0.9 },
    { path: "/jobs", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
    { path: "/privacy", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${BASE}${p.path}`, changeFrequency: "monthly", priority: p.priority }));
}
