# DeepSeek Chat（简单版）

一个单 HTML 的极简 DeepSeek 聊天工具，无构建、无第三方依赖。

## 功能

- 填写 API Key，保存在浏览器 localStorage
- 支持 deepseek-chat / deepseek-reasoner
- 消息列表、发送、清空
- Enter 发送，Shift+Enter 换行
- 单文件，双击即可运行

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/deepseek-chat/index.html

## 使用

1. 打开页面
2. 在顶部填入 DeepSeek API Key（platform.deepseek.com 获取）
3. 选择模型，点 Save
4. 输入消息，点 Send

## 说明

- Key 只存在浏览器本地，不会上传到本工具服务器。
- 浏览器直连 API 需要网络允许；如果被 CORS 拦截，需要自备代理。
- 这是单文件极简版，不支持流式、Markdown、附件、历史记录。
