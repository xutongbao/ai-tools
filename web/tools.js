// Tool registry. Add a tool: create web/tools/<id>/index.html and a README.md,
// then add an entry below. English fields are optional but recommended.
window.AI_TOOLS = [
  {
    category: '入门示例',
    categoryEn: 'Getting Started',
    icon: '✨',
    tools: [
      {
        id: 'hello',
        name: 'Hello World',
        nameEn: 'Hello World',
        path: 'tools/hello/index.html',
        desc: '第一个示例：验证菜单、iframe 和独立页面',
        descEn: 'A minimal example to verify the menu, iframe and standalone page',
        tags: ['示例', 'example', 'hello']
      }
    ]
  },
  {
    category: 'AI 工具',
    categoryEn: 'AI Tools',
    icon: '🤖',
    tools: [
      {
        id: 'deepseek-chat',
        name: 'DeepSeek 对话',
        nameEn: 'DeepSeek Chat',
        path: 'tools/deepseek-chat/app/dist/index.html',
        desc: '完整版 DeepSeek 聊天：Markdown、KaTeX、Mermaid、历史、附件、主题',
        descEn: 'Full DeepSeek chat app with Markdown, KaTeX, Mermaid, history, attachments and themes',
        tags: ['ai', 'chat', 'deepseek']
      }
    ]
  }
];
