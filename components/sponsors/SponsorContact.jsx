"use client";

import { useState } from "react";
import { INBOX, mailtoFallback, sendForm } from "@/lib/sendForm";

// "Do you want to collaborate?" form. Submissions are forwarded to the
// partnerships inbox by FormSubmit (formsubmit.co): no server needed. The very
// first submission makes FormSubmit email an "Activate" link to that inbox;
// after it is clicked once, every message arrives directly.
const TO = INBOX;
const CONTACT = { name: "Herel", photo: "/assets/team/herel-dsouza-icon.webp" };

export default function SponsorContact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | activation | error
  const [fallback, setFallback] = useState("");
  const [reason, setReason] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("_honey")) return; // bots fill the hidden field
    const company = (f.get("company") || "").toString().trim();
    const subject = `New partnership enquiry${company ? ` from ${company}` : ""} (beyondsky.media)`;
    setFallback(mailtoFallback(subject, [
      `Hi ${CONTACT.name},`, "", (f.get("message") || "").toString(), "", "—",
      `Name: ${f.get("name")}`, `Company: ${company}`, `Email: ${f.get("email")}`,
    ]));
    setStatus("sending");
    const r = await sendForm({
      name: f.get("name"), company, email: f.get("email"), message: f.get("message"),
      _subject: subject, _replyto: f.get("email"),
    });
    if (r.ok) { setStatus("sent"); form.reset(); }
    else { setReason(r.message || ""); setStatus(r.activation ? "activation" : "error"); }
  };

  return (
    <section className="spc" id="collaborate" aria-labelledby="spc-title">
      <div className="spc__inner">
        <div className="spc__head">
          <span className="spc__photo">
            {CONTACT.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={CONTACT.photo} alt={CONTACT.name} width="240" height="240" loading="lazy" decoding="async" />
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

        {status === "sent" ? (
          <div className="spc__thanks" role="status">
            <p className="spc__thanks-title">Thanks, your message is on its way.</p>
            <p className="spc__thanks-text">{CONTACT.name} will get back to you soon at the email you gave us.</p>
            <button type="button" className="spc__submit" onClick={() => setStatus("idle")}>Send another</button>
          </div>
        ) : (
          <form className="spc__form" onSubmit={onSubmit}>
            <input type="text" name="_honey" className="spc__honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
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
              <textarea name="message" rows={3} placeholder="Tell us more" required />
            </label>
            <div className="spc__actions">
              {status === "activation" && (
                <p className="spc__note" role="alert">
                  This form is being switched on. Please <a href={fallback}>send your message by email</a> for now.
                </p>
              )}
              {status === "error" && (
                <p className="spc__note" role="alert">
                  We couldn&apos;t send that from here. <a href={fallback}>Send it by email instead</a>, everything is filled in.
                  {reason && <span className="spc__reason">({reason})</span>}
                </p>
              )}
              <button type="submit" className="spc__submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Submit"}
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
