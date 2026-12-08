import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import SponsorHero from "@/components/sponsors/SponsorHero";
import SponsorStats from "@/components/sponsors/SponsorStats";
import SponsorStatement from "@/components/sponsors/SponsorStatement";
import SponsorFormats from "@/components/sponsors/SponsorFormats";
import SponsorProcess from "@/components/sponsors/SponsorProcess";
import SponsorFaq from "@/components/sponsors/SponsorFaq";
import SponsorContact from "@/components/sponsors/SponsorContact";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Sponsors | Beyond Sky",
  description:
    "Partner with Beyond Sky. Every sponsor segment is custom-made, animated and written into the story, so your brand becomes part of the video.",
  alternates: { canonical: "/sponsors" },
};

export default function SponsorsPage() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="home-main">
        <SponsorHero />
        <SponsorStats />
        <SponsorStatement />
        <SponsorFormats />
        <SponsorProcess />
        <SponsorFaq />
        <SponsorContact />
      </main>
      <SiteFooter />
    </>
  );
}
