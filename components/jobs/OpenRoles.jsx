"use client";

import { useEffect, useRef, useState } from "react";
import { INBOX, mailtoFallback, sendForm } from "@/lib/sendForm";

// "Open Roles" table. Apply opens a short form for that role; submissions are
// forwarded to the inbox by FormSubmit (same service as the Sponsors form).
// To add a job, add a line to ROLES.
const TO = INBOX;

const ROLES = [
  { title: "Video Editor", location: "Remote", category: "Post-production" },
  { title: "Script Writer", location: "Remote", category: "Writing" },
];

const OPEN_APPLICATION = { title: "Open application", location: "Remote", category: "Any role" };

function ApplyForm({ role, onClose }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | activation | error
  const [fallback, setFallback] = useState("");
  const [reason, setReason] = useState("");
  const firstField = useRef(null);

  useEffect(() => {
    firstField.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("_honey")) return;
    const subject = `New application: ${role.title} (beyondsky.media)`;
    setFallback(mailtoFallback(subject, [
      `Role: ${role.title}`, `Name: ${f.get("name")}`, `Email: ${f.get("email")}`, `Portfolio: ${f.get("portfolio")}`,
    ]));
    setStatus("sending");
    const r = await sendForm({
      role: role.title, name: f.get("name"), email: f.get("email"), portfolio: f.get("portfolio"),
      _subject: subject, _replyto: f.get("email"),
    });
    if (r.ok) setStatus("sent");
    else { setReason(r.message || ""); setStatus(r.activation ? "activation" : "error"); }
  };

  return (
    <div className="ja" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ja__panel" role="dialog" aria-modal="true" aria-labelledby="ja-title">
        <button type="button" className="ja__close" onClick={onClose} aria-label="Close">×</button>
        <p className="ja__eyebrow">Apply · {role.location} · {role.category}</p>
        <h3 className="ja__title" id="ja-title">{role.title}</h3>

        {status === "sent" ? (
          <div className="ja__thanks" role="status">
            <p className="ja__thanks-title">Thanks, your application is in.</p>
            <p className="ja__thanks-text">We&apos;ll look at your work and get back to you by email.</p>
            <button type="button" className="spc__submit" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form className="spc__form" onSubmit={onSubmit}>
            <input type="text" name="_honey" className="spc__honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className="spc__field">
              <span>Your name</span>
              <input ref={firstField} name="name" type="text" placeholder="Your name" autoComplete="name" required />
            </label>
            <label className="spc__field">
              <span>Email</span>
              <input name="email" type="email" placeholder="Your email" autoComplete="email" required />
            </label>
            <label className="spc__field">
              <span>Portfolio link</span>
              <input name="portfolio" type="url" placeholder="https://" inputMode="url" required />
            </label>
            <div className="spc__actions">
              {status === "activation" && (
                <p className="spc__note" role="alert">
                  Applications are being switched on. Please <a href={fallback}>send it by email</a> for now.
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
    </div>
  );
}

export default function OpenRoles() {
  const [open, setOpen] = useState(null);
  const lastButton = useRef(null);

  const close = () => {
    setOpen(null);
    lastButton.current?.focus();
  };

  return (
    <section className="jr" id="open-roles" aria-labelledby="jr-title">
      <div className="jr__inner">
        <h2 className="jr__title" id="jr-title">Open Roles</h2>
        <div className="jr__table" role="table" aria-label="Open roles">
          <div className="jr__row jr__row--head" role="row">
            <span role="columnheader">Position</span>
            <span role="columnheader">Location</span>
            <span role="columnheader">Category</span>
          </div>
          {ROLES.length === 0 ? (
            <div className="jr__row jr__row--empty" role="row">
              <span role="cell">There are currently no jobs available.</span>
            </div>
          ) : (
            ROLES.map((r) => (
              <button
                key={r.title}
                type="button"
                className="jr__row jr__row--job"
                role="row"
                onClick={(e) => { lastButton.current = e.currentTarget; setOpen(r); }}
              >
                <span role="cell">{r.title}</span>
                <span role="cell">{r.location}</span>
                <span role="cell" className="jr__cat">
                  {r.category}
                  <span className="jr__apply" aria-hidden="true">Apply ↗</span>
                </span>
              </button>
            ))
          )}
        </div>
        <div className="jr__open">
          <div>
            <p className="jr__open-title">Don&apos;t see your role?</p>
            <p className="jr__open-text">We&apos;re always looking for talented animators, researchers and storytellers. Send us your work.</p>
          </div>
          <button
            type="button"
            className="jr__open-btn"
            onClick={(e) => { lastButton.current = e.currentTarget; setOpen(OPEN_APPLICATION); }}
          >
            Send your portfolio <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
      {open && <ApplyForm role={open} onClose={close} />}
    </section>
  );
}
