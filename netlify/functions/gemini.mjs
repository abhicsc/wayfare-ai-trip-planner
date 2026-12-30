import { GoogleGenAI } from '@google/genai';

const MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-3-flash-preview'];

export default async (req) => {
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

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.VITE_GEMINI_API_KEY ||
    ''
  ).trim();
  const hasGatewayGemini = Boolean(process.env.GOOGLE_GEMINI_BASE_URL && process.env.GEMINI_API_KEY);
  const gatewayKey = (process.env.NETLIFY_AI_GATEWAY_KEY || '').trim();
  const gatewayUrl = (process.env.NETLIFY_AI_GATEWAY_URL || '').trim();

  let genAI = null;
  if (hasGatewayGemini) {
    genAI = new GoogleGenAI({});
  } else if (apiKey) {
    genAI = new GoogleGenAI({ apiKey });
  } else if (gatewayKey && gatewayUrl) {
    genAI = new GoogleGenAI({
      apiKey: gatewayKey,
      httpOptions: { baseUrl: gatewayUrl }
    });
  } else {
    return Response.json(
      {
        error: {
          message:
            'Server AI credentials not configured yet. Add GEMINI_API_KEY in Netlify Site Settings → Environment variables and redeploy.'
        }
      },
      { status: 503 }
    );
  }

  let lastError = null;
  for (const model of MODELS) {
    try {
      const response = await genAI.models.generateContent({
        model,
        contents,
        ...(generationConfig ? { config: generationConfig } : {})
      });
      const text = response?.text || '';
      return Response.json({
        candidates: [{ content: { parts: [{ text }] } }]
      });
    } catch (err) {
      lastError = err;
      const status = err?.status || err?.code;
      if (status && status !== 404) {
        return Response.json(
          { error: { message: err?.message || 'Gemini request failed' } },
          { status: typeof status === 'number' ? status : 500 }
        );
      }
    }
  }

  return Response.json(
    { error: { message: lastError?.message || 'Unable to reach Gemini service' } },
    { status: 500 }
  );
};

export const config = {
  path: '/api/gemini',
  method: 'POST'
};
