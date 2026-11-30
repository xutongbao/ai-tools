# AI Tools

A collection of small, AI-powered developer tools — built in public, one tool at a time.

> 用 AI 写的一批开发者小工具集合。每个工具只做一件事，尽量做到开箱即用。

## 特性

- 左侧树状菜单，支持搜索与收藏（收藏保存在浏览器 localStorage）
- 点击菜单，在右侧 iframe 打开工具页面
- 每个工具都是独立 HTML，可以直接双击运行，不依赖构建
- 前端不使用 Vue / React，需要 npm 包时按 vendor 方式引入
- 后端 Node + Express，负责静态托管和工具清单 API

## 目录结构

```
ai-tools/
├─ server/                 # Node + Express
│  ├─ package.json
│  └─ src/index.js         # 静态托管 + /api/tools + /api/health
├─ web/                    # 前端（无框架）
│  ├─ index.html           # 主框架：左菜单 + 右 iframe
│  ├─ assets/
│  │  ├─ app.js
│  │  └─ style.css
│  ├─ tools.js             # 工具注册表（菜单数据）
│  └─ tools/
│     └─ hello/
│        └─ index.html     # 可直接双击的独立工具页
└─ package.json
```

## 快速开始

```bash
npm run install:server
npm run dev
```

打开 http://127.0.0.1:8787

也可以直接双击 `web/tools/hello/index.html` 查看工具页。

## 新增一个工具

1. 在 `web/tools/` 下新建目录，例如 `web/tools/json-format/index.html`
2. 在 `web/tools.js` 的对应分类里加一条：

```js
{ id: 'json-format', name: 'JSON 格式化', path: 'tools/json-format/index.html', desc: '格式化、压缩、校验 JSON', tags: ['json', 'format'] }
```

3. 刷新页面即可，无需构建。

## 使用 npm 包

前端没有构建步骤，工具页要能双击运行，推荐两种方式：

1. 复制到 `web/vendor/`：

```bash
cd web
npm init -y
npm i dayjs
mkdir -p vendor/dayjs
cp node_modules/dayjs/dayjs.min.js vendor/dayjs/
```

然后在 HTML 里：`<script src="../../vendor/dayjs/dayjs.min.js"></script>`

2. CDN（仅在线使用时）：

```html
<script src="https://cdn.jsdelivr.net/npm/dayjs@1/dayjs.min.js"></script>
```

> 双击运行（file://）时不能用 `import "pkg"` 这种裸模块名，必须用相对路径或 CDN。

## API

- `GET /api/health` → `{ ok: true, uptime }`
- `GET /api/tools` → 工具注册表 JSON（读取 web/tools.js）

## License

MIT
