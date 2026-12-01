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
    │     └─ hello/
    │        ├─ index.html     # standalone tool page
    │        └─ README.md      # tool intro + public URL
    └─ package.json

## Quick start

    npm run install:server
    npm run dev

Open http://127.0.0.1:8787.

You can also open web/tools/hello/index.html directly in a browser.

## Add a tool

1. Create web/tools/<tool-id>/index.html
2. Create web/tools/<tool-id>/README.md (features + public URL)
3. Add an entry in web/tools.js:

    { id: 'json-format', name: 'JSON 格式化', nameEn: 'JSON Formatter', path: 'tools/json-format/index.html', desc: '格式化、压缩、校验 JSON', descEn: 'Format, minify and validate JSON', tags: ['json'] }

4. Reload the page. No build step.

## Using npm packages

Each tool page should keep working when opened directly, so avoid bare module imports.
Vendor the package into web/vendor/ and reference it with a relative path, or use a CDN
for online-only pages.

    cd web
    npm init -y
    npm i dayjs
    mkdir -p vendor/dayjs
    cp node_modules/dayjs/dayjs.min.js vendor/dayjs/

Then in the tool HTML:

    <script src="../../vendor/dayjs/dayjs.min.js"></script>

## Deployment

| Environment | Branch | URL |
| --- | --- | --- |
| Production | main | https://chat.xutongbao.top/ai-tools/ |
| Development | dev | local / internal test only |

## Contributing

See CONTRIBUTING.md. Issues and pull requests are welcome.

## License

MIT — see LICENSE.
