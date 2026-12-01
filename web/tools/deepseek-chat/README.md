# DeepSeek Chat

**English** | [简体中文](README.zh-CN.md)

A single-file DeepSeek chat tool with streaming, multiple sessions, local history and Markdown rendering.

## Features

- Streaming by default; stop anytime
- Multiple sessions: create, switch, delete
- History saved in browser localStorage (up to 30 sessions)
- Markdown rendering: code blocks, tables, links, lists
- English / Chinese UI with persisted language
- GitHub-style palette: green primary buttons, blue links, GitHub borders and background
- Supports deepseek-chat / deepseek-reasoner
- API key stored in localStorage
- Enter to send, Shift+Enter for newline
- Single HTML, no build; dependencies loaded via script tags

## Dependencies

Dependencies live inside the tool folder:

    web/tools/deepseek-chat/vendor/marked.min.js
    web/tools/deepseek-chat/vendor/purify.min.js

In the page:

    <script src="vendor/marked.min.js"></script>
    <script src="vendor/purify.min.js"></script>

No package.json and no build step.

## Live

https://chat.xutongbao.top/ai-tools/tools/deepseek-chat/index.html

## Usage

1. Open the page.
2. Enter your DeepSeek API key from platform.deepseek.com.
3. Choose a model and click Save.
4. Type a message and click Send.

## Notes

- The key is stored only in the browser and is never sent to this tool's server.
- Sessions are stored in localStorage; clearing browser data removes them.
- Browser-direct requests may be blocked by CORS or network policy; use your own proxy if needed.
- This is a lightweight single-page version: no attachments, voice, branches, or import/export.
