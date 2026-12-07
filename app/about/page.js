import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import AboutHero from "@/components/about/AboutHero";
import AboutTopics from "@/components/about/AboutTopics";
import AboutProcess from "@/components/about/AboutProcess";
import CommunityLove from "@/components/CommunityLove";
import ContactCta from "@/components/ContactCta";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "About | Beyond Sky",
  description:
    "Beyond Sky explores the fascinating world of aviation, from history and curious facts to the latest trends, with engaging stories and animation that make complex topics easy to enjoy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="home-main">
        <AboutHero />
        <AboutTopics />
        <AboutProcess />
        <CommunityLove />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  );
}
