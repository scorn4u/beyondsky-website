"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Simple text navigation: "home, about, sponsors, jobs, contact."
const NAV_LINKS = [
  { label: "home", href: "/", home: true },
  { label: "about", href: "/about", page: true },
  { label: "sponsors", href: "/sponsors", page: true },
  { label: "jobs", href: "/jobs", page: true },
  { label: "contact", href: "/contact", page: true },
];

export default function SterlingGateKineticNav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false); // slid away while scrolling down
  const [menuOpen, setMenuOpen] = useState(false); // phone hamburger menu

  // Hide the header when scrolling down, bring it back as soon as you scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.max(window.scrollY, 0);
      setIsScrolled(y > 30);
      if (y < 80) setIsHidden(false); // always visible near the top
      else if (y > lastY + 6) setIsHidden(true); // scrolling down
      else if (y < lastY - 6) setIsHidden(false); // scrolling up
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the phone menu on Escape, or if the screen grows to desktop width
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 641px)");
    const onWide = (e) => e.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  // Logo and "home": on the home page scroll back to the top, elsewhere go home
  const goHome = (e) => {
    setMenuOpen(false);
    if (!onHome) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let "open in new tab" work
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Section links: scroll there if the section is on this page, otherwise follow
  // the link to the home page section
  const goToSection = (e) => {
    setMenuOpen(false);
    const href = e.currentTarget.getAttribute("href");
    const id = href.includes("#") ? href.split("#")[1] : "";
    const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth" });
  };

  const handler = (link) => (link.home ? goHome : link.page ? () => setMenuOpen(false) : goToSection);
  const isCurrent = (link) => (link.home && onHome) || (link.page && pathname === link.href);

  return (
    <div className="sterling-gate-root">
      <div
        className={`site-header-wrapper ${isScrolled ? "header-scrolled" : ""} ${
          isHidden && !menuOpen ? "is-hidden" : ""
        }`}
        onFocus={() => setIsHidden(false)}
      >
        <header className="header">
          <div className={`container is--full header-panel ${menuOpen ? "is-menu-open" : ""}`}>
            <nav className="nav-row" aria-label="Beyond Sky Navigation">
              {/* Brand Logo */}
              <Link href="/" className="brand-link" aria-label="Beyond Sky home" onClick={goHome}>
                <div className="brand-logo-wrap">
                  <Image
                    src="/assets/company_logo-white.webp"
                    alt="Beyond Sky Logo"
                    width={290}
                    height={192}
                    className="brand-logo-img"
                    priority
                  />
                </div>
              </Link>

              {/* Text links */}
              <ul className="text-nav">
                {NAV_LINKS.map((link, i) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`text-nav__link${isCurrent(link) ? " is-current" : ""}`}
                      aria-current={isCurrent(link) ? "page" : undefined}
                      onClick={handler(link)}
                    >
                      {link.label}
                    </Link>
                    {i < NAV_LINKS.length - 1 ? "," : "."}
                  </li>
                ))}
              </ul>

              {/* Phones: hamburger button instead of the text links */}
              <button
                type="button"
                className="nav-burger"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </nav>

            {/* always rendered so it can slide open smoothly; inert while closed */}
            <div className={`mobile-nav-wrap ${menuOpen ? "is-open" : ""}`} inert={!menuOpen}>
              <ul className="mobile-nav" id="mobile-nav">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="mobile-nav__link"
                      aria-current={isCurrent(link) ? "page" : undefined}
                      onClick={handler(link)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>
      </div>
    </div>
  );
}
