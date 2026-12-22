import { Plus_Jakarta_Sans, Space_Grotesk, Caveat, Instrument_Serif } from "next/font/google";
import "./globals.css";
import RevealObserver from "@/components/RevealObserver";
import { COMPANY, LINKS } from "@/lib/siteData";
import { SpeedInsights } from "@vercel/speed-insights/next";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["600", "700"],
});

// italic serif accent used in the homepage headline
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif-accent",
  display: "swap",
  weight: ["400"],
  style: ["italic"],
});

export const metadata = {
  metadataBase: new URL("https://www.beyondsky.media"),
  alternates: { canonical: "/" },
  title: "Beyond Sky | Stories From the Skies - Aviation Documentaries & Podcast",
  description: "Explore the fascinating world of aviation with Beyond Sky. Deep-dive documentaries, aerospace history, aircraft engineering, and industry analysis with over 17M views.",
  keywords: [
    "Beyond Sky",
    "Aviation",
    "Airplane Documentaries",
    "Boeing vs Airbus",
    "Stories from the Skies",
    "Aviation Podcast",
    "Aircraft Engineering",
    "Aviation YouTube channel"
  ],
  authors: [{ name: "Beyond Sky" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Beyond Sky | Stories From the Skies",
    description: "Engaging aviation narratives, curious historical facts, and aerospace engineering analysis. 41.5K+ Subscribers & 17M+ Views.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Beyond Sky - Stories From the Skies",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond Sky | Stories From the Skies",
    description: "Engaging narratives and beautiful presentations making complex aviation subjects accessible and entertaining.",
    images: ["/og-image.jpg"],
  },
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Beyond Sky",
  url: "https://www.beyondsky.media",
  logo: "https://www.beyondsky.media/icon.png",
  email: LINKS.email,
  parentOrganization: { "@type": "Organization", name: COMPANY.name },
  sameAs: [LINKS.youtube, LINKS.instagram],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${caveat.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
              window.scrollTo(0, 0);
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
      </head>
      <body className="theme-dark">
        {children}
        <RevealObserver />
        <SpeedInsights />
      </body>
    </html>
  );
}
