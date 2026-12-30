import { GoogleGenAI } from '@google/genai';

const MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-3-flash-preview'];

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const { contents, generationConfig } = body || {};
  if (!contents) {
    return Response.json({ error: 'Missing contents in request body' }, { status: 400 });
  }

  // Netlify AI Gateway injects GEMINI_API_KEY & GOOGLE_GEMINI_BASE_URL automatically
  const apiKey = (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '').trim();
  const genAI = apiKey ? new GoogleGenAI({ apiKey }) : new GoogleGenAI({});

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
