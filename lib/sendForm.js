// Sends a form to the inbox through FormSubmit (formsubmit.co) and reports
// what happened, so the page can react sensibly:
//   { ok: true }                         delivered
//   { ok: false, activation: true }      first-ever submission: FormSubmit has
//                                        emailed an "Activate Form" link instead
//   { ok: false, message }               anything else (blocked, offline, ...)
export const INBOX = "business@beyondsky.media";

export async function sendForm(fields) {
  try {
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
  } catch (e) {
    return { ok: false, message: e && e.message ? e.message : "network error" };
  }
}

// mailto: link with the same details, used as a fallback
export function mailtoFallback(subject, lines) {
  const body = lines.filter(Boolean).join("\n");
  return `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
