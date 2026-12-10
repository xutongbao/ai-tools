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
      },
      {
        id: 'craft-lite',
        name: 'Craft Lite',
        nameEn: 'Craft Lite',
        path: 'tools/craft-lite/index.html',
        desc: '描述 → 生成单文件 HTML，支持前端/后端模式',
        descEn: 'Describe a page → generate a single HTML file, frontend or backend mode',
        tags: ['ai', 'html', 'generator', 'craft']
      },
      {
        id: 'flow-agent',
        name: '流程画布生成',
        nameEn: 'Flow Agent',
        path: 'tools/flow-agent/index.html',
        desc: '用 DeepSeek 生成 Vue Flow 节点图，节点可写脚本、用智谱生图',
        descEn: 'DeepSeek Vue Flow graphs; nodes write scripts and draw images with Zhipu',
        tags: ['ai', 'deepseek', 'zhipu', 'vue-flow', 'graph', 'image']
      }
    ]
  }
];
