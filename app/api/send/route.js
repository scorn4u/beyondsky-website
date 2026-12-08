// Server-side relay for the site's forms (Sponsors "collaborate" form and
// Jobs applications). The browser posts here; this forwards the message to the
// inbox through FormSubmit, so ad blockers or networks that block formsubmit.co
// in the visitor's browser don't matter.
const INBOX = "business@beyondsky.media";
const SITE = "https://www.beyondsky.media";
const ALLOWED = ["name", "company", "email", "message", "role", "portfolio", "_subject", "_replyto"];

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, message: "bad request" }, { status: 400 });
  }
  if (input && input._honey) return Response.json({ ok: true }); // bot

  const fields = { _template: "table", _captcha: "false" };
  for (const k of ALLOWED) {
    if (input[k] != null) fields[k] = String(input[k]).slice(0, k === "message" ? 5000 : 500);
  }
  if (!fields.name || !fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return Response.json({ ok: false, message: "missing name or email" }, { status: 400 });
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${INBOX}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITE,
        Referer: `${SITE}/`,
        "User-Agent": "Mozilla/5.0 (beyondsky.media form relay)",
      },
      body: JSON.stringify(fields),
    });
    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch { /* not JSON */ }
    const msg = (data && data.message) || "";
    if (/activat/i.test(msg)) return Response.json({ ok: false, activation: true, message: msg });
    if (res.ok && (data.success === true || data.success === "true")) return Response.json({ ok: true });
    console.error("FormSubmit relay failed", res.status, text.slice(0, 300));
    return Response.json({ ok: false, message: msg || `FormSubmit HTTP ${res.status}` }, { status: 502 });
  } catch (e) {
    console.error("FormSubmit relay error", e);
    return Response.json({ ok: false, message: "relay could not reach FormSubmit" }, { status: 502 });
  }
}
