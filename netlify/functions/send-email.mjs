function getEnv(name) {
  const fromNetlify =
    typeof globalThis.Netlify !== 'undefined' && globalThis.Netlify?.env?.get
      ? globalThis.Netlify.env.get(name)
      : undefined;
  return (fromNetlify || process.env[name] || '').trim();
}

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: { message: 'Method not allowed' } }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: { message: 'Invalid JSON body' } }, { status: 400 });
  }

  const { type, to, subject, html, text } = body || {};
  if (!to || !subject || (!html && !text)) {
    return Response.json({ error: { message: 'Missing required email fields' } }, { status: 400 });
  }

  const resendKey = getEnv('RESEND_API_KEY');
  const fromAddress = getEnv('EMAIL_FROM') || 'Wayfare <onboarding@resend.dev>';

  if (!resendKey) {
    return Response.json({
      ok: true,
      deliveredVia: 'preview',
      type: type || 'email'
    });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [to],
        subject,
        html: html || `<pre>${text}</pre>`,
        text
      })
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return Response.json(
        { error: { message: data?.message || 'Failed to send email' } },
        { status: res.status }
      );
    }

    return Response.json({ ok: true, deliveredVia: 'resend', id: data?.id });
  } catch (err) {
    return Response.json(
      { error: { message: err?.message || 'Email service error' } },
      { status: 500 }
    );
  }
};

export const config = {
  path: '/api/send-email',
  method: 'POST'
};
