"use client";

import { useState } from "react";

// "Do you want to collaborate?" form. There's no server behind the site, so
// Submit opens the visitor's email app with everything filled in, addressed
// to the partnerships inbox.
const TO = "business@beyondsky.media";
const CONTACT = { name: "Herel", photo: null };

export default function SponsorContact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = (f.get("name") || "").toString().trim();
    const company = (f.get("company") || "").toString().trim();
    const email = (f.get("email") || "").toString().trim();
    const message = (f.get("message") || "").toString().trim();
    const subject = `Partnership enquiry${company ? ` from ${company}` : ""}`;
    const body = `Hi ${CONTACT.name},\n\n${message || "We'd like to talk about a partnership with Beyond Sky."}\n\n—\nName: ${name}\nCompany: ${company}\nEmail: ${email}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="spc" id="collaborate" aria-labelledby="spc-title">
      <div className="spc__inner">
        <div className="spc__head">
          <span className="spc__photo">
            {CONTACT.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={CONTACT.photo} alt={CONTACT.name} />
            ) : (
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <rect width="100" height="100" fill="#d9dce3" />
                <circle cx="50" cy="40" r="17" fill="#a9afbb" />
                <path d="M18 100 C18 74 32 62 50 62 C68 62 82 74 82 100 Z" fill="#a9afbb" />
              </svg>
            )}
          </span>
          <div>
            <h2 className="spc__title" id="spc-title">Do you want to collaborate?</h2>
            <p className="spc__sub">Get in touch with {CONTACT.name}…</p>
          </div>
        </div>

        <form className="spc__form" onSubmit={onSubmit}>
          <label className="spc__field">
            <span>Your name</span>
            <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
          </label>
          <label className="spc__field">
            <span>Company name</span>
            <input name="company" type="text" placeholder="Company name" autoComplete="organization" />
          </label>
          <label className="spc__field">
            <span>Email</span>
            <input name="email" type="email" placeholder="Your email" autoComplete="email" required />
          </label>
          <label className="spc__field">
            <span>Add message</span>
            <textarea name="message" rows={3} placeholder="Tell us more" />
          </label>
          <div className="spc__actions">
            {sent && <p className="spc__note">Your email app should open with the message ready to send.</p>}
            <button type="submit" className="spc__submit">
              Submit
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
