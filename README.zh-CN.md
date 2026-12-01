# AI Tools

[English](README.md) | **简体中文**

[![Website](https://img.shields.io/badge/website-online-brightgreen)](https://chat.xutongbao.top/ai-tools/)
[![GitHub stars](https://img.shields.io/github/stars/xutongbao/ai-tools?style=social)](https://github.com/xutongbao/ai-tools)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)

> 用 AI 写的一批开发者小工具集合。每个工具只做一件事，尽量做到开箱即用。

**网站：** https://chat.xutongbao.top/ai-tools/  
**GitHub：** https://github.com/xutongbao/ai-tools

## 特性

- 默认英文，可切换中文，语言选择会记住
- 侧边栏可拖拽调整宽度，宽度会记住
- 搜索和收藏（localStorage）
- 每个工具都是独立 HTML，可以直接双击运行
- 前端不使用框架，没有构建步骤
- 后端 Node + Express 静态服务

## 目录结构

    ai-tools/
    ├─ server/                 # Node + Express
    │  ├─ package.json
    │  └─ src/index.js         # 静态托管 + /api/tools + /api/health
    ├─ web/                    # 前端（无框架）
    │  ├─ index.html           # 主框架：侧边栏 + iframe
    │  ├─ assets/
    │  │  ├─ app.js            # 中英切换、收藏、拖拽宽度
    │  │  └─ style.css
    │  ├─ tools.js             # 工具注册表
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

## 快速开始

    npm run install:server
    npm run dev

打开 http://127.0.0.1:8787。

也可以直接双击 web/tools/hello/index.html 查看工具页。

## 新增一个工具

1. 新建 web/tools/<tool-id>/index.html
2. 新建 README.md（英文，默认）和 README.zh-CN.md（中文）。
3. 在 web/tools.js 里加一条：

    { id: 'json-format', name: 'JSON 格式化', nameEn: 'JSON Formatter', path: 'tools/json-format/index.html', desc: '格式化、压缩、校验 JSON', descEn: 'Format, minify and validate JSON', tags: ['json'] }

## 工具开发规则

1. 一个工具一个文件夹：web/tools/<tool-id>/ 里放 index.html、README.md 和可选的 vendor/。
2. 小工具不构建：CSS/JS 内联，不建 package.json，不引入打包器，不需要编译。
3. 依赖放在工具目录里：把 npm 的浏览器版文件放到 web/tools/<tool-id>/vendor/，用相对路径 script 引入；不要建全局 web/vendor。
4. 独立和 iframe 都能用：只用相对路径，双击 index.html 也能运行。
5. 中英文界面：提供中英文文案，并记住语言选择。
6. GitHub 风格：主按钮 #1f883d，链接 #0969da，边框 #d0d7de，背景 #f6f8fa，文字 #24292f，次要 #57606a，高亮 #ddf4ff。
7. 在 web/tools.js 注册：id、name/nameEn、path、desc/descEn、tags。
8. 每个工具带 README.md（英文，默认）和 README.zh-CN.md（中文）：功能、在线地址、依赖；不要写开发 IP 和密钥。
9. API Key、Token 只放浏览器 localStorage，不提交到仓库。
10. 尽量不加依赖；需要时只 vendor 浏览器版文件。

## 使用 npm 包

把浏览器版文件放到工具自己的 vendor/：

    web/tools/<tool-id>/vendor/dayjs.min.js

工具 HTML 里：

    <script src="vendor/dayjs.min.js"></script>

不需要 package.json，不需要构建。

## 部署

| 环境 | 分支 | 地址 |
| --- | --- | --- |
| 生产 | main | https://chat.xutongbao.top/ai-tools/ |
| 开发 | dev | 本地 / 内网验证 |

## 贡献

见 CONTRIBUTING.md。欢迎提交 Issue 和 Pull Request。

## License

MIT，见 LICENSE。
