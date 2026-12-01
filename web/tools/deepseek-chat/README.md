# DeepSeek Chat

单文件 DeepSeek 对话工具，浏览器直连 DeepSeek API，支持流式输出。

## 功能

- 支持 deepseek-chat / deepseek-reasoner
- 流式输出，可随时停止
- API Key 保存在浏览器 localStorage
- 单 HTML、无依赖，可下载后双击运行
- 中英文界面切换

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/deepseek-chat/index.html

## 使用

1. 打开页面，点右上角 Settings / 设置
2. 填入 DeepSeek API Key（在 platform.deepseek.com 获取）
3. 选择模型，保存
4. 输入消息发送

## 说明

- Key 只存在浏览器本地，不会上传到本工具的服务器。
- 如果浏览器直连被 CORS 或网络拦截，可以在设置里把 API Base URL 改成你自己的代理地址。
- 本工具是 deepseek-ai/chat-demo 的轻量单文件版，保留了聊天、流式、模型选择和设置。
