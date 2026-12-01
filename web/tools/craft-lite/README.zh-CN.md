# Craft Lite

[English](README.md) | **简体中文**

单页 AI 生成器：描述一个页面，DeepSeek 生成一个可直接运行的 HTML 文件。

## 功能

- 描述页面，生成一个完整 HTML
- 用真实浏览器检查目标 URL（截图 + DOM 文本 + 样式）
- 把检查摘要带进生成提示词
- 渲染生成的 HTML 并截图，同时提取页面指标用于对比
- 显示目标页与生成页的文本/元素差异条
- 一键「改进」：带入目标证据、生成页证据和可选备注重新生成
- sandbox iframe 预览
- 下载或复制生成的 HTML
- 模式 A：Key 留在浏览器，直接请求 API
- 模式 B：Key 只用于本次请求发送到本工具后端，后端调用 DeepSeek
- 中英文界面，语言选择记忆
- GitHub 风格配色

## 两种模式

- 模式 A（浏览器）：浏览器直接请求 API，可能受 CORS 影响。
- 模式 B（后端）：浏览器把 Key 发到 /api/tools/craft-lite/generate；后端只用于本次请求，不存储、不记录日志。

## 检查与对比

1. 输入目标 URL，点「分析参考页面」（旁边的 ？ 按钮有功能说明）
2. 后端用 Playwright Chromium（Edge 仅兜底）打开页面，截图并提取标题、文本、颜色、字体
3. 生成时把检查摘要作为参考
4. 生成后后端渲染 HTML 并截图
5. 页面并排显示目标截图和生成截图、差异条（文本重合度、元素数量、标题），以及实时 iframe 预览
6. 「改进」会把当前 HTML、两组证据、差异和备注发回模型，再渲染改进后的页面

本地测试 localhost：

    set CRAFT_LITE_ALLOW_LOCAL=1

生产环境不要开启。

## 后端接口

    POST /api/tools/craft-lite/inspect
    { "url": "https://example.com" }

    POST /api/tools/craft-lite/render
    { "html": "<!doctype html>..." }

    POST /api/tools/craft-lite/refine
    {
      "html": "<!doctype html>...",
      "prompt": "原始描述",
      "feedback": "可选的改进备注",
      "diff": "观察到的差异",
      "key": "sk-...",
      "model": "deepseek-chat",
      "apiBase": "https://api.deepseek.com",
      "inspection": { "title": "..." },
      "metrics": { "title": "...", "links": 1 }
    }

    POST /api/tools/craft-lite/generate
    {
      "prompt": "描述页面",
      "key": "sk-...",
      "model": "deepseek-chat",
      "apiBase": "https://api.deepseek.com",
      "url": "https://example.com",
      "inspection": { "title": "...", "text": "...", "bodyStyle": {} }
    }

## 依赖

- Node 服务端安装 playwright
- 为服务账户安装 Playwright 自带 Chromium：

    set PLAYWRIGHT_BROWSERS_PATH=C:\ProgramData\ms-playwright
    npx playwright install chromium

- Microsoft Edge 仅作为兜底
- 前端无构建

## 范围

- 检查网页、生成单 HTML、渲染并截图对比。
- 不生成多文件项目，不跑 npm install / 测试。
- 不包含完整 coding agent、反汇编。
- 不是 craft-anything 完整复刻。

## 安全

- 模式 B 的 Key 只在单次请求内存中使用，不写日志。
- 检查默认阻止内网地址；只有 CRAFT_LITE_ALLOW_LOCAL=1 时允许 localhost。
- 渲染时禁用 JavaScript 并阻止网络请求；依赖 JS 的页面截图可能和实时预览不同。
- 预览使用 sandbox="allow-scripts" 的 iframe，不允许同源。
- 生成的代码可能有风险，离开沙箱前请先审查。
- API 地址可配置；生产需要校验并限制出站访问。
