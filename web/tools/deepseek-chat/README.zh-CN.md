# DeepSeek Chat

[English](README.md) | **简体中文**

单 HTML 的 DeepSeek 聊天工具，默认流式输出，多会话，本地保存，Markdown 渲染，中英切换。

## 功能

- 默认流式输出，可随时停止
- 多会话：新建、切换、删除
- 聊天记录保存到浏览器 localStorage（最多 30 个会话）
- Markdown 渲染：代码块、表格、链接、列表
- 中英文切换，语言选择会记住
- GitHub 风格配色：绿色主按钮、蓝色链接、GitHub 边框/底色
- 支持 deepseek-chat / deepseek-reasoner
- API Key 保存在 localStorage
- Enter 发送，Shift+Enter 换行
- 单 HTML，无构建；依赖通过 script 标签引入

## 依赖

依赖都放在本工具自己的目录里，不存在全局 vendor：

    web/tools/deepseek-chat/vendor/marked.min.js
    web/tools/deepseek-chat/vendor/purify.min.js

页面中通过相对路径引入：

    <script src="vendor/marked.min.js"></script>
    <script src="vendor/purify.min.js"></script>

不需要 package.json，不需要编译。

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/deepseek-chat/index.html

## 使用

1. 打开页面
2. 填入 DeepSeek API Key（platform.deepseek.com 获取）
3. 选择模型，点 Save / 保存
4. 输入消息，点 Send / 发送

## 说明

- Key 只存在浏览器本地，不会上传到本工具服务器。
- 会话存在 localStorage，清空浏览器数据会丢失。
- 浏览器直连如果被 CORS 或网络拦截，需要自备代理。
- 这是轻量单页版，不包含附件、语音、分支、导入导出。
