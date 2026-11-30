// 工具注册表：新增工具时，在 tools/ 下建目录，并在这里加一条。
window.AI_TOOLS = [
  {
    category: '入门示例',
    icon: '✨',
    tools: [
      {
        id: 'hello',
        name: 'Hello World',
        path: 'tools/hello/index.html',
        desc: '第一个示例：验证菜单、iframe 和独立页面',
        tags: ['示例', 'hello']
      }
    ]
  }
];
