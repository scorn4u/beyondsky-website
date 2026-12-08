import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import ContactPage from "@/components/contact/ContactPage";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Contact | Beyond Sky",
  description: "Get in touch with Beyond Sky about partnerships, sponsorships and collaborations.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="home-main">
        <ContactPage />
      </main>
      <SiteFooter />
    </>
  );
}
