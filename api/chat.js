// Vercel serverless endpoint. Keep POLLINATIONS_API_KEY in Vercel Environment Variables;
// never place a secret key in this browser-side HTML or in the GitHub repository.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Faqat POST so‘rovi qabul qilinadi.' });
  }
  const apiKey = process.env.POLLINATIONS_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'AI server hali sozlanmagan: POLLINATIONS_API_KEY server muhitiga kiritilishi kerak.' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length || messages.length > 16) {
    return res.status(400).json({ error: 'Xabarlar soni noto‘g‘ri.' });
  }
  const cleanMessages = messages.map((m) => ({
    role: ['user', 'assistant'].includes(m?.role) ? m.role : 'user',
    content: m?.content ?? ''
  }));
  const system = typeof body.system === 'string' ? body.system.slice(0, 12000) : '';
  const payload = {
    model: process.env.POLLINATIONS_MODEL || 'openai/gpt-5.4-nano',
    messages: [...(system ? [{ role: 'system', content: system }] : []), ...cleanMessages],
    temperature: 0.7,
    max_tokens: 4096
  };
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 70000);
  try {
    const upstream = await fetch('https://gen.pollinations.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = result?.error?.message || result?.message || `AI provayder xatosi (${upstream.status})`;
      return res.status(upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502)
        .json({ error: String(message).slice(0, 240) });
    }
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== 'string' || !answer.trim()) {
      return res.status(502).json({ error: 'AI provayder bo‘sh javob qaytardi.' });
    }
    return res.status(200).json({ answer: answer.trim() });
  } catch (error) {
    const message = error?.name === 'AbortError' ? 'AI javobi uzoq vaqt oldi. Qayta urinib ko‘ring.' : 'AI provayderiga ulanish amalga oshmadi.';
    return res.status(502).json({ error: message });
  } finally {
    clearTimeout(timeout);
  }
}
