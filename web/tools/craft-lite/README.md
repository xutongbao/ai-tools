# Craft Lite

**English** | [简体中文](README.zh-CN.md)

A single-page AI generator: describe a page, DeepSeek writes one runnable HTML file.

## Features

- Describe a page and generate one complete HTML file
- Inspect a target URL with a real browser (screenshot + DOM text + styles)
- Feed the inspection summary into the generation prompt
- Render the generated HTML and capture a screenshot plus page metrics for comparison
- Show a text/element diff between target and generated page
- Refine the current page with one click, using target evidence, generated evidence and optional notes
- Sandboxed iframe preview
- Download or copy the generated HTML
- Mode A: key stays in the browser and calls the API directly
- Mode B: key is sent to this tool's backend for one request; the backend calls DeepSeek
- English / Chinese UI with persisted language
- GitHub-style palette

## Modes

- Mode A (Browser): the browser sends the request directly to the API. CORS may apply.
- Mode B (Backend): the browser posts the key to /api/tools/craft-lite/generate; the server uses it for this request only, does not store or log it.

## Inspect and compare

1. Enter a target URL and click Analyze reference page (the ? button explains what it does).
2. The backend opens the URL with Playwright Chromium (Edge is only a fallback), captures a screenshot and extracts title, text, colors and font styles.
3. Generate uses that inspection summary as evidence.
4. After generation the backend renders the HTML and captures a screenshot.
5. The UI shows target and generated screenshots side by side, a diff bar (text overlap, element counts, title), plus the live iframe preview.
6. Refine sends the current HTML, both evidence sets, the diff and optional refinement notes back to the model, then re-renders the improved page.

Local testing of localhost URLs:

    set CRAFT_LITE_ALLOW_LOCAL=1

Do not enable this in production.

## Backend API

    POST /api/tools/craft-lite/inspect
    { "url": "https://example.com" }

    POST /api/tools/craft-lite/render
    { "html": "<!doctype html>..." }

    POST /api/tools/craft-lite/refine
    {
      "html": "<!doctype html>...",
      "prompt": "original description",
      "feedback": "optional refinement notes",
      "diff": "observed differences",
      "key": "sk-...",
      "model": "deepseek-chat",
      "apiBase": "https://api.deepseek.com",
      "inspection": { "title": "..." },
      "metrics": { "title": "...", "links": 1 }
    }

    POST /api/tools/craft-lite/generate
    {
      "prompt": "describe the page",
      "key": "sk-...",
      "model": "deepseek-chat",
      "apiBase": "https://api.deepseek.com",
      "url": "https://example.com",
      "inspection": { "title": "...", "text": "...", "bodyStyle": {} }
    }

## Requirements

- Node server with playwright
- Playwright bundled Chromium installed for the service:

    set PLAYWRIGHT_BROWSERS_PATH=C:\ProgramData\ms-playwright
    npx playwright install chromium

- Microsoft Edge is only a fallback
- No build step for the frontend

## Scope

- Inspect a web page, generate a single HTML file, render and compare screenshots.
- Does not build a multi-file project or run npm install / tests.
- Does not run a full coding agent or disassembly engine.
- Not a full craft-anything clone.

## Security

- Mode B keys are held in memory for one request; do not log them.
- Inspect blocks private network addresses unless CRAFT_LITE_ALLOW_LOCAL=1.
- Render disables JavaScript and blocks network requests; screenshots of JS-heavy pages may differ from the live iframe.
- Preview uses an iframe with sandbox="allow-scripts" and no same-origin permission.
- Generated code may be malicious; review before opening outside the sandbox.
- API Base URL is configurable; production should validate it and restrict egress.
