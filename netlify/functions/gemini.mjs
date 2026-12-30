const MODELS = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.0-flash'];

function getEnv(name) {
  const fromNetlify =
    typeof globalThis.Netlify !== 'undefined' && globalThis.Netlify?.env?.get
      ? globalThis.Netlify.env.get(name)
      : undefined;
  return (fromNetlify || process.env[name] || '').trim();
}

export default async (req) => {
  const apiKey =
    getEnv('GEMINI_API_KEY') ||
    getEnv('GOOGLE_API_KEY') ||
    getEnv('VITE_GEMINI_API_KEY');
  const gatewayKey = getEnv('NETLIFY_AI_GATEWAY_KEY');
  const gatewayUrl = getEnv('NETLIFY_AI_GATEWAY_URL');
  const geminiBaseUrl = getEnv('GOOGLE_GEMINI_BASE_URL');

  if (req.method === 'GET') {
    const matchedEnvKeys = Object.keys(process.env).filter((k) =>
      /GEMINI|GOOGLE|AI_GATEWAY|VITE_/i.test(k)
    );
    return Response.json({
      ok: Boolean(apiKey || (gatewayKey && gatewayUrl)),
      hasGeminiKey: Boolean(getEnv('GEMINI_API_KEY')),
      hasGoogleKey: Boolean(getEnv('GOOGLE_API_KEY')),
      hasViteKey: Boolean(getEnv('VITE_GEMINI_API_KEY')),
      hasGateway: Boolean(gatewayKey && gatewayUrl),
      matchedEnvKeys
    });
  }

  if (req.method !== 'POST') {
    return Response.json({ error: { message: 'Method not allowed' } }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: { message: 'Invalid JSON request body' } }, { status: 400 });
  }

  const { contents, generationConfig } = body || {};
  if (!contents) {
    return Response.json({ error: { message: 'Missing contents in request body' } }, { status: 400 });
  }

  if (!apiKey && !(gatewayKey && gatewayUrl)) {
    return Response.json(
      {
        error: {
          message:
            'GEMINI_API_KEY is not visible to Netlify Functions. In Netlify → Environment variables, ensure Scopes includes "Functions" (or All scopes) and click Trigger deploy.'
        }
      },
      { status: 503 }
    );
  }

  const payload = JSON.stringify({
    contents,
    ...(generationConfig ? { generationConfig } : {})
  });

  const baseUrl = (geminiBaseUrl || 'https://generativelanguage.googleapis.com').replace(/\/$/, '');

  let lastErrorMessage = 'Unable to reach Gemini service';
  let lastStatus = 500;

  for (const model of MODELS) {
    const url = apiKey
      ? `${baseUrl}/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`
      : `${gatewayUrl.replace(/\/$/, '')}/v1beta/models/${model}:generateContent`;

    const headers = { 'Content-Type': 'application/json' };
    if (!apiKey && gatewayKey) {
      headers.Authorization = `Bearer ${gatewayKey}`;
    }

    try {
      const res = await fetch(url, { method: 'POST', headers, body: payload });
      const data = await res.json().catch(() => null);

      if (res.ok && data) {
        return Response.json(data);
      }

      lastStatus = res.status || 500;
      lastErrorMessage = data?.error?.message || `Gemini API returned HTTP ${lastStatus}.`;
      if (lastStatus !== 404) {
        return Response.json({ error: { message: lastErrorMessage } }, { status: lastStatus });
      }
    } catch (err) {
      lastStatus = 500;
      lastErrorMessage = err?.message || 'Network error calling Gemini';
    }
  }

  return Response.json({ error: { message: lastErrorMessage } }, { status: lastStatus });
};

export const config = {
  path: '/api/gemini',
  method: ['GET', 'POST']
};
