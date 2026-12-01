"use client";

import { useState } from "react";

const EMAIL = "business@beyondsky.media";

// Closing call to action for brands: headline + business email (click to email, or copy).
export default function ContactCta() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: select the address so it can be copied by hand
      const el = document.getElementById("contact-email");
      if (el) window.getSelection()?.selectAllChildren(el);
    }
  };

  return (
    <section className="contact-cta" id="contact" aria-labelledby="contact-cta-title">
      <div className="contact-cta__inner">
        <h2 className="contact-cta__title" id="contact-cta-title">
          Ready to reach <em className="contact-cta__accent">millions?</em>
        </h2>

        <div className="contact-cta__row">
          <a className="contact-cta__email" id="contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
            <span className="contact-cta__arrow" aria-hidden="true">↗</span>
          </a>
          <button type="button" className="contact-cta__copy" onClick={copy}>
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <span className="contact-cta__status" role="status" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </div>
    </section>
  );
}
