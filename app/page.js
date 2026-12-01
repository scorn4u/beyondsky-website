import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import HomeHero from "@/components/HomeHero";
import SponsorsSection from "@/components/SponsorsSection";
import PartnerLogos from "@/components/PartnerLogos";
import CommunityLove from "@/components/CommunityLove";
import JoinTeam from "@/components/JoinTeam";
import ContactCta from "@/components/ContactCta";
import SiteFooter from "@/components/SiteFooter";

// No intro animation: the page opens straight on a photo hero that says who
// Beyond Sky is, so brands and sponsors see the important content immediately.
export default function Home() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="home-main">
        <HomeHero />
        <SponsorsSection />
        <PartnerLogos />
        <CommunityLove />
        <JoinTeam />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
