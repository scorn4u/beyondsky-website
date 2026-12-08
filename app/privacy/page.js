import SterlingGateKineticNav from "@/components/SterlingGateKineticNav";
import SiteFooter from "@/components/SiteFooter";
import { COMPANY, LINKS } from "@/lib/siteData";

export const metadata = {
  title: "Privacy Policy | Beyond Sky",
  description: "How Beyond Sky handles the information you send us through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <SterlingGateKineticNav />
      <main id="main-content" className="legal">
        <article className="legal__inner">
          <h1>Privacy Policy</h1>
          <p className="legal__date">Last updated: December 2026</p>

          <p>
            This policy explains what information we collect when you visit beyondsky.media and how we use it. The website
            and the Beyond Sky channel are operated by {COMPANY.name}, based in the {COMPANY.country} (&ldquo;we&rdquo;, &ldquo;us&rdquo;).
          </p>

          <h2>What we collect</h2>
          <p>We only collect what you choose to send us through our forms:</p>
          <ul>
            <li><strong>Contact and partnership forms:</strong> your name, email address, company name (optional) and your message.</li>
            <li><strong>Job applications:</strong> your name, email address and a link to your portfolio.</li>
          </ul>
          <p>
            We don&apos;t use advertising trackers or analytics cookies, and we don&apos;t ask you to create an account. Like
            almost every website, our hosting provider keeps short-lived technical logs (such as IP address and browser type)
            to keep the site secure and running.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to your message or partnership enquiry.</li>
            <li>To review your job application and get in touch about it.</li>
            <li>To keep a record of our conversations with partners.</li>
          </ul>
          <p>We never sell your information, and we don&apos;t use it for marketing unless you ask us to.</p>

          <h2>Services we use</h2>
          <p>To deliver form messages to our inbox and run this site, we rely on a few trusted providers:</p>
          <ul>
            <li><strong>Web3Forms</strong> and <strong>FormSubmit</strong>: pass your form message on to our email.</li>
            <li><strong>Vercel</strong>: hosts this website.</li>
            <li><strong>Zoho Mail</strong>: our business email, where your messages are stored.</li>
          </ul>
          <p>These providers only process your information to provide their service to us.</p>

          <h2>How long we keep it</h2>
          <p>
            We keep messages for as long as needed to handle your enquiry or application, and for a reasonable time afterwards
            for our records. You can ask us to delete them at any time.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask to see, correct or delete the information we hold about you. Just email us and we&apos;ll take care of
            it. Depending on where you live (for example in the EU, UK or California), you may have additional rights under
            local law.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Our site links to YouTube and Instagram. When you visit them, their own privacy policies apply.
          </p>

          <h2>Children</h2>
          <p>Our forms are meant for businesses and job applicants. We don&apos;t knowingly collect information from children under 13.</p>

          <h2>Changes</h2>
          <p>If we update this policy, we&apos;ll change the date at the top of this page.</p>

          <h2>Contact</h2>
          <p>
            Questions about privacy? Email <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
