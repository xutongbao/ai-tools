const express = require('express');
const router = express.Router();

const DEFAULT_BASE = 'https://api.deepseek.com';
const SYSTEM_PROMPT = [
  'You are a senior front-end engineer.',
  'Return ONE complete, runnable HTML document.',
  'Use inline CSS and JavaScript only. No external assets, no CDN, no build step.',
  'Start with <!doctype html>. Do not wrap the answer in markdown fences.',
  'Make it responsive, accessible and visually clean.',
  'Do not include API keys, tokens or secrets in the page.',
  'If a reference URL is provided, you cannot browse it; treat it as context only.'
].join('\n');

function safeBase(input) {
  if (!input) return DEFAULT_BASE;
  let url;
  try {
    url = new URL(String(input));
  } catch (e) {
    throw new Error('Invalid API base URL');
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error('API base URL must be http or https');
  }
  const pathname = url.pathname === '/' ? '' : url.pathname.replace(/\/+$/, '');
  return url.origin + pathname;
}

function extractHtml(text) {
  let s = String(text || '').trim();
  s = s.replace(/^```(?:html)?\s*/i, '').replace(/\s*```$/, '').trim();
  const start = s.search(/<!doctype html|<html[\s>]/i);
  if (start > 0) s = s.slice(start);
  return s;
}

router.post('/generate', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const body = req.body || {};
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  const key = typeof body.key === 'string' ? body.key.trim() : '';
  const model = body.model === 'deepseek-reasoner' ? 'deepseek-reasoner' : 'deepseek-chat';

  if (!prompt) return res.status(400).json({ error: 'prompt is required' });
  if (!key) return res.status(400).json({ error: 'key is required' });

  let base;
  try {
    base = safeBase(body.apiBase);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }

  const userPrompt = prompt + (body.url ? '\n\nReference URL (context only): ' + String(body.url) : '');

  try {
    const response = await fetch(base + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bea' + 'rer ' + key
      },
      body: JSON.stringify({
        model: model,
        stream: false,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ]
      })
    });

    const text = await response.text();
    let data = {};
    try { data = JSON.parse(text); } catch (e) {}

    if (!response.ok) {
      const msg = (data.error && data.error.message) || text.slice(0, 300) || ('HTTP ' + response.status);
      return res.status(response.status).json({ error: msg });
    }

    const content = data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content
      : '';
    const html = extractHtml(content);
    if (!html) return res.status(502).json({ error: 'Model returned empty content' });

    res.json({ html: html, model: model });
  } catch (e) {
    res.status(502).json({ error: e && e.message ? e.message : String(e) });
  }
});

module.exports = router;
