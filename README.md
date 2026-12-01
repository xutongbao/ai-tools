# AI Tools

**English** | [简体中文](README.zh-CN.md)

[![Website](https://img.shields.io/badge/website-online-brightgreen)](https://chat.xutongbao.top/ai-tools/)
[![GitHub stars](https://img.shields.io/github/stars/xutongbao/ai-tools?style=social)](https://github.com/xutongbao/ai-tools)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)

> A collection of small, AI-powered developer tools — built in public, one tool at a time.

**Website:** https://chat.xutongbao.top/ai-tools/  
**GitHub:** https://github.com/xutongbao/ai-tools

## Features

- English by default, switch to 中文; the language choice is remembered
- Resizable sidebar; the width is remembered
- Search and favorites (stored in localStorage)
- Each tool is a standalone HTML page — you can double-click it to run
- No frontend framework and no build step
- Node + Express static server

## Structure

    ai-tools/
    ├─ server/                 # Node + Express
    │  ├─ package.json
    │  └─ src/index.js         # static hosting + /api/tools + /api/health
    ├─ web/                    # frontend (no framework)
    │  ├─ index.html           # shell: sidebar + iframe
    │  ├─ assets/
    │  │  ├─ app.js            # i18n, favorites, resizable sidebar
    │  │  └─ style.css
    │  ├─ tools.js             # tool registry
    │  └─ tools/
    │     ├─ hello/
    │     │  ├─ index.html
    │     │  ├─ README.md
    │     │  └─ README.zh-CN.md
    │     └─ deepseek-chat/
    │        ├─ index.html
    │        ├─ README.md
    │        ├─ README.zh-CN.md
    │        └─ vendor/
    │           ├─ marked.min.js
    │           └─ purify.min.js
    └─ package.json

## Quick start

    npm run install:server
    npm run dev

Open http://127.0.0.1:8787.

You can also open web/tools/hello/index.html directly in a browser.

## Add a tool

1. Create web/tools/<tool-id>/index.html
2. Create README.md (English, default) and README.zh-CN.md (Chinese) in the tool folder.
3. Add an entry in web/tools.js:

    { id: 'json-format', name: 'JSON 格式化', nameEn: 'JSON Formatter', path: 'tools/json-format/index.html', desc: '格式化、压缩、校验 JSON', descEn: 'Format, minify and validate JSON', tags: ['json'] }

## Tool development rules

These rules keep the catalog consistent, offline-friendly and easy to maintain.

1. One tool, one folder: web/tools/<tool-id>/ contains index.html, README.md and optional vendor/.
2. No build for small tools: inline CSS/JS, no package.json, no bundler, no compile step.
3. Dependencies live inside the tool: put browser-ready npm files in web/tools/<tool-id>/vendor/ and load them with relative script tags. No global web/vendor folder.
4. Works standalone and in the iframe: use relative paths only; opening index.html directly must still work.
5. Bilingual UI: provide English and Chinese labels and persist the selected language.
6. GitHub-style theme: primary #1f883d, links #0969da, border #d0d7de, background #f6f8fa, text #24292f, muted #57606a, highlight #ddf4ff.
7. Register in web/tools.js with id, name/nameEn, path, desc/descEn and tags.
8. Each tool ships README.md (English, default) and README.zh-CN.md (Chinese) with features, public URL and dependencies. Never put the dev IP or secrets in them.
9. API keys and tokens stay in the browser localStorage; never commit them.
10. Prefer no dependency. When a library is required, vendor only the browser build you need.

## Using npm packages

Download the browser build and vendor it inside the tool:

    web/tools/<tool-id>/vendor/dayjs.min.js

Then in the tool HTML:

    <script src="vendor/dayjs.min.js"></script>

No package.json and no build step are needed.

## Deployment

| Environment | Branch | URL |
| --- | --- | --- |
| Production | main | https://chat.xutongbao.top/ai-tools/ |
| Development | dev | local / internal test only |

## Contributing

See CONTRIBUTING.md. Issues and pull requests are welcome.

## License

MIT — see LICENSE.
