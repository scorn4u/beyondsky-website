import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import JobsHero from "@/components/jobs/JobsHero";
import OpenRoles from "@/components/jobs/OpenRoles";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Jobs | Beyond Sky",
  description: "We are always hiring editors, writers, researchers and narrators who love aviation and great storytelling.",
  alternates: { canonical: "/jobs" },
};

export default function JobsPage() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="home-main">
        <JobsHero />
        <OpenRoles />
      </main>
      <SiteFooter />
    </>
  );
}
