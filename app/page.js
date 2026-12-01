import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import AboutIntro from "@/components/AboutIntro";
import JoinTeam from "@/components/JoinTeam";
import SiteFooter from "@/components/SiteFooter";

// No intro animation: the page opens straight on who Beyond Sky is,
// so brands and sponsors see the important content immediately.
export default function Home() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="home-main">
        <AboutIntro />
        <JoinTeam />
      </main>
      <SiteFooter />
    </>
  );
}
