import Link from "next/link";
import { COMPANY, LINKS } from "@/lib/siteData";
import { InstagramIcon, YouTubeIcon } from "@/components/icons/SocialIcons";

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/jobs", label: "Jobs" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer sf">
      <div className="sf__top">
        <div className="sf__brand">
          <p className="sf__name">Beyond Sky<span>.</span></p>
          <p className="sf__tag">Aviation stories, animated.</p>
          <div className="sf__social">
            <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="Beyond Sky on YouTube" className="sf__icon sf__icon--yt"><YouTubeIcon /></a>
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Beyond Sky on Instagram" className="sf__icon sf__icon--ig"><InstagramIcon /></a>
          </div>
        </div>
        <nav className="sf__col" aria-label="Footer">
          <p className="sf__head">Pages</p>
          <ul>
            {PAGES.map((p) => (<li key={p.href}><Link href={p.href}>{p.label}</Link></li>))}
          </ul>
        </nav>
        <div className="sf__col">
          <p className="sf__head">Get in touch</p>
          <ul>
            <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
            <li><Link href="/sponsors#collaborate">Partner with us</Link></li>
            <li><Link href="/jobs#open-roles">Open roles</Link></li>
          </ul>
        </div>
      </div>
      <div className="sf__bottom">
        <p>© {COMPANY.year} Beyond Sky. Operated by {COMPANY.name}, USA. All rights reserved.</p>
        <Link href="/privacy">Privacy policy</Link>
      </div>
    </footer>
  );
}
