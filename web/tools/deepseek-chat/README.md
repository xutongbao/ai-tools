# DeepSeek Chat

单 HTML 的 DeepSeek 聊天工具，默认流式输出，多会话，本地保存，Markdown 渲染。

## 功能

- 默认流式输出，可随时停止
- 多会话：新建、切换、删除
- 聊天记录保存到浏览器 localStorage（最多 30 个会话）
- Markdown 渲染：代码块、表格、链接、列表
- 支持 deepseek-chat / deepseek-reasoner
- API Key 保存在 localStorage
- Enter 发送，Shift+Enter 换行
- 单 HTML，无构建；依赖通过 script 标签引入

## 依赖

- marked 12.0.2
- DOMPurify 3.0.11

文件放在 web/vendor/marked/ 和 web/vendor/dompurify/，通过 <script> 引入，不需要编译。

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/deepseek-chat/index.html

## 使用

1. 打开页面
2. 填入 DeepSeek API Key（platform.deepseek.com 获取）
3. 选择模型，点 Save
4. 输入消息，点 Send

## 说明

- Key 只存在浏览器本地，不会上传到本工具服务器。
- 会话存在 localStorage，清空浏览器数据会丢失。
- 浏览器直连如果被 CORS 或网络拦截，需要自备代理。
- 这是轻量单页版，不包含附件、语音、分支、导入导出。
