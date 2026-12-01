# DeepSeek Chat

完整版 DeepSeek 聊天工具，基于 [deepseek-ai/chat-demo](https://github.com/deepseek-ai/chat-demo)（MIT）接入 ai-tools。

## 功能

- 多会话、自动标题、重命名、删除、搜索
- 消息分支、编辑问题、重新生成、继续生成、停止生成
- 流式输出、深度思考、智能搜索、链接阅读、来源引用
- 附件上传/粘贴/拖拽、语音输入、朗读回复
- Markdown、代码高亮、KaTeX 公式、Mermaid 图表
- 简体中文 / English，浅色 / 深色 / 跟随系统
- 移动端布局
- 历史导入/导出（ZIP）
- API Key 与设置存 localStorage，会话与附件存 IndexedDB
- 浏览器直连 DeepSeek API，无需应用后端

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/deepseek-chat/app/dist/index.html

## 使用

1. 打开页面，首次会提示填写 API Key
2. 在 https://platform.deepseek.com/ 获取 Key
3. 保存后开始聊天

## 二次开发

源码在 app/ 目录，保留了原项目的 package.json 和 rspack 配置。

    cd app
    pnpm install
    pnpm dev      # 开发服务器
    pnpm build    # 构建 dist

Windows 下如果 pnpm build 的脚本不兼容，可执行：

    cd app
    $env:NODE_ENV='production'
    pnpm exec rspack build -c rspack.config.ts

构建产物输出到 app/dist，菜单指向 app/dist/index.html。

## 说明

- 这是 chat-demo 的 fork，MIT 许可，分发时保留 app/LICENSE。
- Key 只保存在浏览器 localStorage，不会上传到本工具服务器。
- 浏览器直连如果被 CORS 或网络拦截，可在设置里改 API 地址为你的代理。
- 单文件轻量版仍保留在 ../index.html，功能较少，作为备用。
