# Craft Lite

[English](README.md) | **简体中文**

单页 AI 生成器：描述一个页面，DeepSeek 生成一个可直接运行的 HTML 文件。

## 功能

- 描述页面，生成一个完整 HTML
- 模式 A：Key 留在浏览器，直接请求 API
- 模式 B：Key 只用于本次请求发送到本工具后端，后端调用 DeepSeek
- sandbox iframe 预览
- 下载或复制生成的 HTML
- 中英文界面，语言选择记忆
- GitHub 风格配色
- 前端无构建

## 两种模式

- 模式 A（浏览器）：浏览器直接请求 API，可能受 CORS 影响。
- 模式 B（后端）：浏览器把 Key 发到 /api/tools/craft-lite/generate；后端只用于本次请求，不存储、不记录日志。

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/craft-lite/index.html

## 后端接口

    POST /api/tools/craft-lite/generate
    {
      "prompt": "描述页面",
      "key": "sk-...",
      "model": "deepseek-chat",
      "apiBase": "https://api.deepseek.com",
      "url": "https://example.com"
    }

返回：

    { "html": "<!doctype html>...", "model": "deepseek-chat" }

## 范围

- 根据描述生成单个 HTML 文件。
- 暂时不抓取目标 URL。
- 不是 craft-anything 完整复刻：没有多文件项目、构建测试、编码代理、反汇编。

## 安全

- 模式 B 的 Key 只在单次请求内存中使用，不写日志。
- 预览使用 sandbox="allow-scripts" 的 iframe，不允许同源。
- 生成的代码可能有风险，离开沙箱前请先审查。
- API 地址可配置为代理；生产环境需要做校验。
