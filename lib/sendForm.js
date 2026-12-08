// Sends a form to the inbox. First through the site's own relay (/api/send,
// which forwards to FormSubmit from the server), then, if the relay isn't
// there (e.g. a static preview), straight to FormSubmit from the browser.
//   { ok: true }                     delivered
//   { ok: false, activation: true }  first-ever submission: FormSubmit emailed
//                                    an "Activate Form" link instead
//   { ok: false, message }           anything else
export const INBOX = "business@beyondsky.media";

// Web3Forms access key for business@beyondsky.media (get one free at
// web3forms.com: enter the email, the key arrives in that inbox). It is safe
// to keep in the page; it only lets people send messages to this inbox.
// While empty, the forms use FormSubmit instead.
const WEB3FORMS_KEY = "0e9992a0-8107-4f12-9b8a-32c84725467a";

async function viaWeb3Forms(fields) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: fields._subject,
      from_name: "Beyond Sky website",
      replyto: fields._replyto || fields.email,
      ...Object.fromEntries(Object.entries(fields).filter(([k]) => !k.startsWith("_"))),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok && data.success) return { ok: true };
  return { ok: false, message: data.message || `Web3Forms HTTP ${res.status}` };
}

async function viaRelay(fields) {
  const res = await fetch("/api/send", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(fields),
  });
  if (res.status === 404 || res.status === 405) return null; // no relay here
  const data = await res.json().catch(() => null);
  if (!data) return { ok: false, message: `HTTP ${res.status}` };
  return data;
}

async function direct(fields) {
  const res = await fetch(`https://formsubmit.co/ajax/${INBOX}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _template: "table", ...fields }),
  });
  const data = await res.json().catch(() => ({}));
  const msg = (data && data.message) || "";
  if (/activat/i.test(msg)) return { ok: false, activation: true, message: msg };
  if (res.ok && (data.success === true || data.success === "true")) return { ok: true };
  return { ok: false, message: msg || `HTTP ${res.status}` };
}

export async function sendForm(fields) {
  if (WEB3FORMS_KEY) {
    try {
      const w = await viaWeb3Forms(fields);
      if (w.ok) return w;
    } catch {
      /* fall back to FormSubmit below */
    }
  }
  try {
    const r = await viaRelay(fields);
    if (r) return r;
  } catch {
    /* fall through to direct */
  }
  try {
    return await direct(fields);
  } catch (e) {
    return { ok: false, message: e && e.message ? e.message : "network error" };
  }
}

export function mailtoFallback(subject, lines) {
  const body = lines.filter(Boolean).join("\n");
  return `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
