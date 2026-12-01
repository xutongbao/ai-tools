const express = require('express');
const dns = require('dns').promises;
const net = require('net');
process.env.PLAYWRIGHT_BROWSERS_PATH = process.env.PLAYWRIGHT_BROWSERS_PATH || 'C:\\ProgramData\\ms-playwright';
const { chromium } = require('playwright');
const router = express.Router();

const DEFAULT_BASE = 'https://api.deepseek.com';
const ALLOW_LOCAL = process.env.CRAFT_LITE_ALLOW_LOCAL === '1';
const MAX_TEXT = 8000;
const MAX_HTML = 1000000;

const SYSTEM_PROMPT = [
  'You are a senior front-end engineer.',
  'Return ONE complete, runnable HTML document.',
  'Use inline CSS and JavaScript only. No external assets, no CDN, no build step.',
  'Start with <!doctype html>. Do not wrap the answer in markdown fences.',
  'Make it responsive, accessible and visually clean.',
  'Do not include API keys, tokens or secrets in the page.',
  'If target inspection is provided, use it as evidence about layout, colors, typography and content.',
  'You cannot browse the reference URL yourself; treat it as context only.'
].join('\n');

const REFINE_SYSTEM_PROMPT = [
  'You are a senior front-end engineer doing a refinement pass on an existing single-file HTML page.',
  'You receive the current HTML, evidence collected from the target page in a real browser, evidence collected from the current generated page, and optional reviewer notes.',
  'Return the FULL updated HTML document. Not a diff, not an explanation, not a code fence.',
  'Use inline CSS and JavaScript only. No external assets, no CDN, no build step.',
  'Start with <!doctype html>. Keep it responsive, accessible and visually clean.',
  'Preserve what already works and change only what improves the match with the target and the reviewer notes.',
  'Do not include API keys, tokens or secrets in the page.'
].join('\n');

// Runs inside the page context; must stay self-contained (serialized by Playwright).
function pageMetrics() {
  const norm = (v) => String(v || '').replace(/\s+/g, ' ').trim();
  const body = document.body;
  const root = document.documentElement;
  const text = norm(body && body.innerText) ||
    norm(root && root.innerText) ||
    norm(body && body.textContent) ||
    norm(root && root.textContent);
  const style = (el) => {
    if (!el) return null;
    const s = getComputedStyle(el);
    return { color: s.color, background: s.backgroundColor, font: s.fontFamily, fontSize: s.fontSize };
  };
  const heading = document.querySelector('h1') || document.querySelector('h2');
  const button = document.querySelector('button, [role="button"], a.button, .button');
  return {
    title: norm(document.title),
    text: text.slice(0, 8000),
    bodyStyle: style(body),
    headingStyle: style(heading),
    buttonStyle: style(button),
    links: document.querySelectorAll('a').length,
    images: document.querySelectorAll('img').length,
    buttons: document.querySelectorAll('button, [role="button"]').length,
    headings: document.querySelectorAll('h1, h2, h3').length,
    sections: document.querySelectorAll('section, header, footer, main, nav, aside').length,
    lang: (root && root.lang) || ''
  };
}

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const p = ip.split('.').map(Number);
    if (p.length !== 4 || p.some(Number.isNaN)) return false;
    return p[0] === 0 || p[0] === 10 || p[0] === 127 ||
      (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
      (p[0] === 192 && p[1] === 168) ||
      (p[0] === 169 && p[1] === 254);
  }
  if (net.isIPv6(ip)) {
    const s = ip.toLowerCase();
    return s === '::1' || s.startsWith('fc') || s.startsWith('fd') || s.startsWith('fe80');
  }
  return false;
}

function isPrivateHost(host) {
  const h = String(host || '').replace(/^\[|\]$/g, '').toLowerCase();
  return h === 'localhost' || h.endsWith('.localhost') ||
    h === '::1' || h.startsWith('fc') || h.startsWith('fd') || h.startsWith('fe80') ||
    /^127\./.test(h) || /^10\./.test(h) ||
    /^192\.168\./.test(h) ||
    /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(h) ||
    /^169\.254\./.test(h);
}

async function assertPublicUrl(raw) {
  let u;
  try { u = new URL(String(raw)); } catch (e) { throw new Error('Invalid URL'); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error('Only http/https URLs are allowed');
  const host = u.hostname.toLowerCase();
  if (!ALLOW_LOCAL && isPrivateHost(host)) throw new Error('Private network URLs are not allowed');
  let addrs;
  try { addrs = await dns.lookup(host, { all: true }); } catch (e) { throw new Error('Cannot resolve host'); }
  if (!ALLOW_LOCAL) {
    for (const a of addrs) {
      if (isPrivateIp(a.address)) throw new Error('Private network URLs are not allowed');
    }
  }
  return u;
}

function safeBase(input) {
  if (!input) return DEFAULT_BASE;
  let url;
  try { url = new URL(String(input)); } catch (e) { throw new Error('Invalid API base URL'); }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('API base URL must be http or https');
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

const UPSTREAM_RETRY_STATUS = new Set([429, 500, 502, 503, 504]);

// 单次补全请求；上游 429/5xx 或网络抖动时自动重试一次。
async function chatCompletion(base, key, body) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 1200));
    let response;
    let text;
    try {
      response = await fetch(base + '/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bea' + 'rer ' + key
        },
        body: JSON.stringify(body)
      });
      text = await response.text();
    } catch (e) {
      lastError = new Error('Upstream network error: ' + (e && e.message ? e.message : String(e)));
      lastError.status = 502;
      continue;
    }
    let data = {};
    try { data = JSON.parse(text); } catch (e) {}
    if (response.ok) {
      const content = data.choices && data.choices[0] && data.choices[0].message
        ? data.choices[0].message.content
        : '';
      return { content: content };
    }
    const msg = (data.error && data.error.message) || text.slice(0, 300) || ('HTTP ' + response.status);
    const err = new Error(msg);
    err.status = response.status;
    if (!UPSTREAM_RETRY_STATUS.has(response.status)) throw err;
    lastError = err;
  }
  throw lastError || new Error('Upstream request failed');
}

async function withBrowser(fn) {
  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      timeout: 25000,
      args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']
    });
  } catch (e) {
    browser = await chromium.launch({ channel: 'msedge', headless: true, timeout: 20000 });
  }
  try { return await fn(browser); } finally { await browser.close(); }
}

async function inspectUrl(raw) {
  const u = await assertPublicUrl(raw);
  return withBrowser(async (browser) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      ignoreHTTPSErrors: true,
      javaScriptEnabled: true
    });
    await context.route('**/*', (route) => {
      try {
        const x = new URL(route.request().url());
        if (x.protocol !== 'http:' && x.protocol !== 'https:') return route.abort();
        if (!ALLOW_LOCAL && isPrivateHost(x.hostname)) return route.abort();
      } catch (e) {
        return route.abort();
      }
      return route.continue();
    });
    const page = await context.newPage();
    await page.goto(u.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(800);
    const info = await page.evaluate(pageMetrics);
    const shot = await page.screenshot({ type: 'jpeg', quality: 60, fullPage: false });
    return Object.assign({}, info, {
      url: page.url(),
      screenshot: 'data:image/jpeg;base64,' + shot.toString('base64')
    });
  });
}

async function renderHtml(html) {
  return withBrowser(async (browser) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      javaScriptEnabled: false,
      ignoreHTTPSErrors: true
    });
    await context.route('**/*', (route) => route.abort());
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'load', timeout: 15000 });
    await page.waitForTimeout(300);
    const metrics = await page.evaluate(pageMetrics);
    const shot = await page.screenshot({ type: 'jpeg', quality: 60, fullPage: false });
    return {
      screenshot: 'data:image/jpeg;base64,' + shot.toString('base64'),
      metrics: metrics
    };
  });
}

function inspectionText(insp) {
  if (!insp || typeof insp !== 'object') return '';
  const lines = [];
  if (insp.title) lines.push('Title: ' + String(insp.title));
  if (insp.url) lines.push('URL: ' + String(insp.url));
  if (insp.text) lines.push('Text excerpt: ' + String(insp.text).slice(0, 3000));
  if (insp.bodyStyle) lines.push('Body style: ' + JSON.stringify(insp.bodyStyle));
  if (insp.headingStyle) lines.push('Heading style: ' + JSON.stringify(insp.headingStyle));
  if (insp.buttonStyle) lines.push('Button style: ' + JSON.stringify(insp.buttonStyle));
  if (insp.links != null) lines.push('Links: ' + insp.links);
  if (insp.images != null) lines.push('Images: ' + insp.images);
  if (insp.buttons != null) lines.push('Buttons: ' + insp.buttons);
  return lines.join('\n');
}

router.post('/inspect', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const url = req.body && typeof req.body.url === 'string' ? req.body.url.trim() : '';
  if (!url) return res.status(400).json({ error: 'url is required' });
  try {
    const data = await inspectUrl(url);
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e && e.message ? e.message : String(e) });
  }
});

router.post('/render', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const html = req.body && typeof req.body.html === 'string' ? req.body.html : '';
  if (!html.trim()) return res.status(400).json({ error: 'html is required' });
  if (html.length > MAX_HTML) return res.status(413).json({ error: 'html is too large' });
  try {
    const rendered = await renderHtml(html);
    res.json({ screenshot: rendered.screenshot, metrics: rendered.metrics });
  } catch (e) {
    res.status(500).json({ error: e && e.message ? e.message : String(e) });
  }
});

router.post('/generate', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const body = req.body || {};
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  const key = typeof body.key === 'string' ? body.key.trim() : '';
  const model = body.model === 'deepseek-reasoner' ? 'deepseek-reasoner' : 'deepseek-chat';

  if (!prompt) return res.status(400).json({ error: 'prompt is required' });
  if (!key) return res.status(400).json({ error: 'key is required' });

  let base;
  try { base = safeBase(body.apiBase); } catch (e) { return res.status(400).json({ error: e.message }); }

  let userPrompt = prompt;
  if (body.url) userPrompt += '\n\nReference URL (context only): ' + String(body.url);
  const extra = inspectionText(body.inspection);
  if (extra) userPrompt += '\n\nTarget inspection (from a real browser):\n' + extra;

  try {
    const result = await chatCompletion(base, key, {
      model: model,
      stream: false,
      max_tokens: model === 'deepseek-chat' ? 8192 : undefined,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ]
    });
    const html = extractHtml(result.content);
    if (!html) return res.status(502).json({ error: 'Model returned empty content' });
    res.json({ html: html, model: model });
  } catch (e) {
    res.status(e && e.status ? e.status : 502).json({ error: e && e.message ? e.message : String(e) });
  }
});

router.post('/refine', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const body = req.body || {};
  const html = typeof body.html === 'string' ? body.html : '';
  const key = typeof body.key === 'string' ? body.key.trim() : '';
  const model = body.model === 'deepseek-reasoner' ? 'deepseek-reasoner' : 'deepseek-chat';

  if (!html.trim()) return res.status(400).json({ error: 'html is required' });
  if (html.length > MAX_HTML) return res.status(413).json({ error: 'html is too large' });
  if (!key) return res.status(400).json({ error: 'key is required' });

  let base;
  try { base = safeBase(body.apiBase); } catch (e) { return res.status(400).json({ error: e.message }); }

  const parts = [];
  if (body.prompt) parts.push('Original description:\n' + String(body.prompt).slice(0, 4000));
  if (body.url) parts.push('Reference URL (context only): ' + String(body.url));
  if (body.feedback) parts.push('Reviewer notes for this refinement:\n' + String(body.feedback).slice(0, 2000));
  const target = inspectionText(body.inspection);
  if (target) parts.push('Target page evidence (real browser):\n' + target);
  const currentMetrics = inspectionText(body.metrics);
  if (currentMetrics) parts.push('Current generated page evidence (real browser):\n' + currentMetrics);
  if (body.diff) parts.push('Observed differences vs target:\n' + String(body.diff).slice(0, 2000));
  parts.push('Current HTML document:\n' + html);
  parts.push('Return the improved complete HTML document now.');
  const userPrompt = parts.join('\n\n');

  try {
    const result = await chatCompletion(base, key, {
      model: model,
      stream: false,
      max_tokens: model === 'deepseek-chat' ? 8192 : undefined,
      messages: [
        { role: 'system', content: REFINE_SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ]
    });
    const refined = extractHtml(result.content);
    if (!refined) return res.status(502).json({ error: 'Model returned empty content' });
    res.json({ html: refined, model: model });
  } catch (e) {
    res.status(e && e.status ? e.status : 502).json({ error: e && e.message ? e.message : String(e) });
  }
});

module.exports = router;
