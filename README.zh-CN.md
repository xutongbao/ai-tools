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
    │     └─ hello/
    │        ├─ index.html     # 可双击的独立工具页
    │        └─ README.md      # 工具介绍 + 在线地址
    └─ package.json

## 快速开始

    npm run install:server
    npm run dev

打开 http://127.0.0.1:8787。

也可以直接双击 web/tools/hello/index.html 查看工具页。

## 新增一个工具

1. 新建 web/tools/<tool-id>/index.html
2. 新建 web/tools/<tool-id>/README.md（功能 + 在线地址）
3. 在 web/tools.js 里加一条：

    { id: 'json-format', name: 'JSON 格式化', nameEn: 'JSON Formatter', path: 'tools/json-format/index.html', desc: '格式化、压缩、校验 JSON', descEn: 'Format, minify and validate JSON', tags: ['json'] }

4. 刷新页面即可，无需构建。

## 使用 npm 包

工具页要能双击运行，不要使用裸模块名。推荐把包复制到 web/vendor/，用相对路径引用；
只在线使用的页面也可以直接用 CDN。

    cd web
    npm init -y
    npm i dayjs
    mkdir -p vendor/dayjs
    cp node_modules/dayjs/dayjs.min.js vendor/dayjs/

然后在工具 HTML 里：

    <script src="../../vendor/dayjs/dayjs.min.js"></script>

## 部署

| 环境 | 分支 | 地址 |
| --- | --- | --- |
| 生产 | main | https://chat.xutongbao.top/ai-tools/ |
| 开发 | dev | 本地 / 内网验证 |

## 贡献

见 CONTRIBUTING.md。欢迎提交 Issue 和 Pull Request。

## License

MIT，见 LICENSE。
