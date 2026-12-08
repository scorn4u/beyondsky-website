"use client";

import { useState } from "react";
import { INBOX, mailtoFallback, sendForm } from "@/lib/sendForm";

const YOUTUBE = "https://www.youtube.com/@BeyondSky-m5e/videos";

export default function ContactPage() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | activation | error
  const [fallback, setFallback] = useState("");
  const [reason, setReason] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("_honey")) return;
    const subject = "New message from the contact page (beyondsky.media)";
    setFallback(mailtoFallback(subject, [(f.get("message") || "").toString(), "", "—", `Name: ${f.get("name")}`, `Email: ${f.get("email")}`]));
    setStatus("sending");
    const r = await sendForm({ name: f.get("name"), email: f.get("email"), message: f.get("message"), _subject: subject, _replyto: f.get("email") });
    if (r.ok) { setStatus("sent"); form.reset(); }
    else { setReason(r.message || ""); setStatus(r.activation ? "activation" : "error"); }
  };

  return (
    <section className="cp" aria-labelledby="cp-title">
      <div className="cp__grid">
        <div className="cp__art">
          <p className="cp__say">say hi!</p>
          <p className="cp__big">Ready to reach <em>millions?</em></p>
          <svg className="cp__plane" viewBox="0 0 100 40" aria-hidden="true">
            <path d="M4 20 Q4 14 12 14 H80 Q96 14 98 20 Q96 26 80 26 H12 Q4 26 4 20Z" fill="#ffffff" />
            <path d="M44 14 L58 2 H64 L56 14Z M44 26 L58 38 H64 L56 26Z" fill="#e7ebf3" />
            <path d="M8 14 L4 4 H10 L18 14Z" fill="#ffc61a" />
            <path d="M84 16 Q92 16 94 20 H84Z" fill="#1d2b53" />
          </svg>
          <span className="cp__trail" aria-hidden="true" />
        </div>

        <div className="cp__card">
          <div className="cp__head">
            <h1 className="cp__title" id="cp-title">Contact Us</h1>
            <a className="cp__social" href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="Beyond Sky on YouTube">
              <svg viewBox="0 0 28 20" aria-hidden="true">
                <path d="M27.4 3.1A3.5 3.5 0 0 0 24.9.6C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9Z" fill="currentColor" />
                <path d="M11.2 14.3 18.5 10l-7.3-4.3Z" fill="#ffffff" />
              </svg>
            </a>
          </div>

          <ul className="cp__list">
            <li>
              <span className="cp__icon cp__icon--mail" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M3 6.5h18v11H3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="m3.5 7 8.5 6.5L20.5 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
              </span>
              <span>
                <strong>Email</strong>
                <a href={`mailto:${INBOX}`}>{INBOX}</a>
              </span>
            </li>
          </ul>

          {status === "sent" ? (
            <div className="cp__thanks" role="status">
              <p className="cp__thanks-title">Thanks, your message is on its way.</p>
              <p>We&apos;ll get back to you soon.</p>
              <button type="button" className="spc__submit" onClick={() => setStatus("idle")}>Send another</button>
            </div>
          ) : (
            <form className="cp__form" onSubmit={onSubmit}>
              <input type="text" name="_honey" className="spc__honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="cp__fields">
                <label className="cp__field">
                  <span>Name</span>
                  <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
                </label>
                <label className="cp__field">
                  <span>Email</span>
                  <input name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
                </label>
                <label className="cp__field cp__field--wide">
                  <span>Message</span>
                  <textarea name="message" rows={4} placeholder="Tell us about your brand or idea…" required />
                </label>
              </div>
              <button type="submit" className="cp__send" disabled={status === "sending"} aria-label="Send message">
                <span className="cp__send-label">{status === "sending" ? "Sending…" : "Send"}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-4 16-4-7-8-1Z" fill="currentColor" /></svg>
              </button>
              {status === "activation" && <p className="spc__note cp__note" role="alert">This form is being switched on. Please <a href={fallback}>send your message by email</a> for now.</p>}
              {status === "error" && (
                <p className="spc__note cp__note" role="alert">
                  We couldn&apos;t send that from here. <a href={fallback}>Send it by email instead</a>, everything is filled in.
                  {reason && <span className="spc__reason">({reason})</span>}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
