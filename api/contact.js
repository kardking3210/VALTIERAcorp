const MAX_BODY = 6500;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : '';

export default async function contactHandler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  const host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
  const origin = req.headers.origin;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return res.status(403).json({ error: 'Request origin could not be verified.' });
    } catch {
      return res.status(403).json({ error: 'Request origin could not be verified.' });
    }
  }
  const rawSize = Buffer.byteLength(JSON.stringify(req.body ?? {}), 'utf8');
  if (rawSize > MAX_BODY) return res.status(413).json({ error: 'Your message is too long.' });
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });
  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const company = clean(body.company, 120);
  const industry = clean(body.industry, 100);
  const country = clean(body.country, 80);
  const requirements = clean(body.requirements, 3000);
  if (name.length < 2 || !EMAIL.test(email) || company.length < 2 || !industry || !country || requirements.length < 20) {
    return res.status(400).json({ error: 'Please review the required fields and try again.' });
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || 'valtieracorp@gmail.com';
  if (!apiKey || !from) return res.status(503).json({ error: 'The consultation email service is not configured yet. Please email us directly.' });
  const text = [
    'New VALTIÉRAcorp consultation request',
    '', `Name: ${name}`, `Business email: ${email}`, `Company: ${company}`,
    `Industry: ${industry}`, `Country: ${country}`, '', 'Requirements:', requirements,
  ].join('\n');
  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Consultation request — ${company}`, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (!delivery.ok) return res.status(502).json({ error: 'We could not deliver your request right now. Please email us directly.' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'We could not deliver your request right now. Please email us directly.' });
  }
}
