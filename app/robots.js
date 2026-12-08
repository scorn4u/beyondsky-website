export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://www.beyondsky.media/sitemap.xml",
    host: "https://www.beyondsky.media",
  };
}
