// Sends a form to the inbox. First through the site's own relay (/api/send,
// which forwards to FormSubmit from the server), then, if the relay isn't
// there (e.g. a static preview), straight to FormSubmit from the browser.
//   { ok: true }                     delivered
//   { ok: false, activation: true }  first-ever submission: FormSubmit emailed
//                                    an "Activate Form" link instead
//   { ok: false, message }           anything else
export const INBOX = "business@beyondsky.media";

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
