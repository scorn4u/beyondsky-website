import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import SponsorHero from "@/components/sponsors/SponsorHero";
import SponsorStatement from "@/components/sponsors/SponsorStatement";
import SponsorContact from "@/components/sponsors/SponsorContact";
import PartnerLogos from "@/components/PartnerLogos";
import ContactCta from "@/components/ContactCta";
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
        <SponsorStatement />
        <SponsorContact />
        <PartnerLogos />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
