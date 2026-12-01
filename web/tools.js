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
        path: 'tools/deepseek-chat/index.html',
        desc: '极简单页 DeepSeek 聊天，单 HTML',
        descEn: 'Minimal single-page DeepSeek chat in one HTML file',
        tags: ['ai', 'chat', 'deepseek']
      }
    ]
  }
];
