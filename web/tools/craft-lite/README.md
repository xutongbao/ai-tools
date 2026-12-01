# Craft Lite

**English** | [简体中文](README.zh-CN.md)

A single-page AI generator: describe a page, DeepSeek writes one runnable HTML file.

## Features

- Describe a page and generate one complete HTML file
- Mode A: key stays in the browser and calls the API directly
- Mode B: key is sent to this tool's backend for one request; the backend calls DeepSeek
- Sandboxed iframe preview
- Download or copy the generated HTML
- English / Chinese UI with persisted language
- GitHub-style palette
- No build step for the frontend

## Modes

- Mode A (Browser): the browser sends the request directly to the API. CORS may apply.
- Mode B (Backend): the browser posts the key to /api/tools/craft-lite/generate; the server uses it for this request only, does not store or log it.

## Live

https://chat.xutongbao.top/ai-tools/tools/craft-lite/index.html

## Backend API

    POST /api/tools/craft-lite/generate
    {
      "prompt": "describe the page",
      "key": "sk-...",
      "model": "deepseek-chat",
      "apiBase": "https://api.deepseek.com",
      "url": "https://example.com"
    }

Response:

    { "html": "<!doctype html>...", "model": "deepseek-chat" }

## Scope

- Generates a single HTML file from a description.
- Does not inspect a target URL yet.
- Not a full craft-anything clone: no multi-file project, build/test loop, coding agent or disassembly.

## Security

- Mode B keys are held in memory for one request; do not log them.
- Preview uses an iframe with sandbox="allow-scripts" and no same-origin permission.
- Generated code may be malicious; review before opening outside the sandbox.
- API Base URL is configurable for proxies; validate it in production.
