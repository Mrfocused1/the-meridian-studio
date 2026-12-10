// Receives the enquiry form and emails it to the studio through Resend.
// Needs two environment variables in Vercel: RESEND_API_KEY and ENQUIRY_FROM (a sender on a domain verified in Resend).
// Optional: ENQUIRY_TO (defaults to the studio inbox). Without a key the function answers 503 and the form falls back to the visitor's email app.
const TO = process.env.ENQUIRY_TO || 'hello@themeridianstudio.co.uk';
const clean = (v, n) => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim().slice(0, n);
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  const key = process.env.RESEND_API_KEY, from = process.env.ENQUIRY_FROM;
  if (!key || !from) return res.status(503).json({ ok: false, error: 'not configured' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
    const name = clean(b.name, 120), email = clean(b.email, 200);
  const services = Array.isArray(b.services) ? b.services.map((s) => clean(s, 80)).join(', ') : clean(b.services, 300);
  const budget = clean(b.budget, 120), message = String(b.message == null ? '' : b.message).trim().slice(0, 4000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ ok: false, error: 'invalid' });
  const phone = clean(b.phone, 60), source = clean(b.source, 60), utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map((k) => b[k] ? k + '=' + clean(b[k], 80) : '').filter(Boolean).join(' ');
  const rows = [['Name', name], ['Email', email], ['Phone', phone], ['What they need', services], ['Budget', budget], ['What is not working', message], ['Source', source], ['Campaign', utm]].filter((x) => x[1]);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from, to: [TO], reply_to: email,
      subject: 'New project enquiry from ' + name,
      text: rows.map((x) => x[0] + ': ' + x[1]).join('\n'),
      html: rows.map((x) => '<p><b>' + x[0] + ':</b> ' + esc(x[1]).replace(/\n/g, '<br>') + '</p>').join('')
    })
  });
  if (!r.ok) return res.status(502).json({ ok: false });
  return res.status(200).json({ ok: true });
};
