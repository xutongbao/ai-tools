# Flow Agent 流程画布生成

[English](README.md) | **简体中文**

用一句话描述流程，让 DeepSeek 在 Vue Flow 画布上把节点和连线画出来。所有数据都留在浏览器里。

## 功能

- 页面上配置 DeepSeek API Key、接口地址和模型
- 聊天式面板：记录在上，输入框固定在底部；Enter 发送，Shift+Enter 换行
- 可以像聊天一样对话；只有你要求改图时，它才动画布
- 智能体会增量修改：增加、改名、删除节点，增加或删除连线，清空画布
- 智能体把描述转换成真实的 Vue Flow 节点与连线
- 继续调整时保留已有节点
- 可以自己加节点：选输入 / 任务 / 输出，点「加节点」，或双击画布
- 双击节点改名称，双击连线改标签，选中后按「删除选中」或 Delete / Backspace 删除
- Toonflow 风格节点卡片：上方标题、下方内容卡，左右两侧各一个圆形连接点
- 连线是贝塞尔曲线、实线，不是蚂蚁线
- 多项目：新建、重命名、切换、删除
- 项目、节点图、视口、活动记录全部存 localStorage
- 导入 / 导出节点图 JSON
- 支持拖动、缩放、平移、手动连线和删除
- 一键整理布局、适应视图
- 中英文界面，语言选择会记住
- GitHub 风格配色：绿色主按钮、蓝色链接、GitHub 边框与背景
- 单 HTML 页面，无需构建，无需框架脚手架

## 依赖

依赖的浏览器版文件都放在工具自己的目录里：

    web/tools/flow-agent/vendor/vue.global.prod.js
    web/tools/flow-agent/vendor/vue-flow-core.iife.js
    web/tools/flow-agent/vendor/vue-flow-core.css
    web/tools/flow-agent/vendor/vue-flow-theme.css
    web/tools/flow-agent/vendor/vue-flow-background.iife.js
    web/tools/flow-agent/vendor/vue-flow-minimap.iife.js
    web/tools/flow-agent/vendor/vue-flow-minimap.css

版本：Vue 3.5.x、@vue-flow/core 1.48.x。加载顺序为 Vue → Vue Flow core → background → minimap。

页面本身不需要 package.json，也没有构建步骤。

## 在线地址

https://chat.xutongbao.top/ai-tools/tools/flow-agent/index.html

## 使用说明

1. 打开页面，填写 DeepSeek API Key。
2. 可选：修改接口地址（默认 `https://api.deepseek.com`）和模型。
3. 直接聊天，或描述一个流程，例如："搭一个客服分流流程：接入 → 分类 → 分到账单/技术 → 人工复核。"
4. 点「发送」。打招呼、提问会得到普通回复，画布不动；要求改图时才应用修改。
5. 用自然语言改图，例如"删除分类节点""把 n1 改名为接入""把复核连到结束"。
6. 拖动节点调整位置，或从端口手动连线。新连线是实线贝塞尔曲线。
7. 也可以自己加节点：选好类型点「加节点」，或双击画布空白处。双击节点改名，双击连线改标签，选中后点「删除选中」删除。
8. 用顶部项目选择器保存多个独立的流程。

## 隐私

- API Key 只保存在当前浏览器的 localStorage。
- 请求从浏览器直接发往你配置的接口地址。
- Key 和项目数据不会发送到其他地方。

如果浏览器因 CORS 拦截请求，请把接口地址换成你自己的代理。

## 技术说明

- Vue 使用 `vendor/vue.global.prod.js`（带运行时编译器的全局构建）。
- Vue Flow 使用官方 IIFE 构建，共享全局 `Vue`。
- 智能体被要求返回一个 JSON 对象：`reply`，以及可选的 `actions[]`。支持 `add_node`、`update_node`、`delete_node`、`add_edge`、`delete_edge`、`clear`。
- 动作按顺序应用到当前画布：清理 ID（也接受精确的节点名称）、忽略指向不存在节点的边、去重，最多 40 个节点 / 80 条边。`add_node` 用了已存在的 id 时会改成更新该节点。
- 仍然接受整图替换（`nodes[]` + `edges[]`），但空的 `nodes` 数组视为"不改画布"，避免闲聊误清空；要清空请用 `clear` 动作。
- 闲聊时省略 actions；如果模型直接返回纯文字，整段文字就作为回复显示，画布保持不动。
- 每次请求会带上最近 12 轮对话，"删除刚才那个节点"这类追问能接上上下文。
- 连线统一用 Vue Flow 的 `default`（三次贝塞尔），`animated: false` 且没有虚线样式；旧数据里的 smoothstep 连线在加载时会被转换。
- 节点是自定义 Vue 组件：上方标题行 + 下方卡片，左侧 `<Handle type="target">`、右侧 `<Handle type="source">`；内置节点盒子的样式被清掉，由 220px 宽的卡片负责外观。
- 手动加节点时按当前视口换算屏幕坐标：工具栏按钮落在画布中央附近，双击则落在鼠标位置；工具栏连续添加会自动右移，避免重叠。
- 状态以 300ms 防抖写入 localStorage 的 `flow-agent:state`。
- vendor 里的 Vue Flow IIFE 打了单行补丁：它的 `isDev()` 引用了未定义的 `production` 标识（1.48.2 的打包问题），会在控制台抛错。补丁后按生产模式处理，其他代码未改。
- 直接双击 `index.html`（`file://`）可以编辑画布，但浏览器可能拦截 `null` 源发起的 API 请求。要用智能体请通过服务地址打开。
