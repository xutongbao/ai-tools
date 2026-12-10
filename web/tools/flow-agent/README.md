# Flow Agent

**English** | [简体中文](README.zh-CN.md)

Describe a workflow in plain language and let DeepSeek draw it on a Vue Flow canvas. Everything runs in the browser; projects and API settings live in localStorage.

## Features

- Configure DeepSeek API key, base URL and model on the page
- Chat panel with messages on top and the composer at the bottom; Enter sends, Shift+Enter adds a new line
- Chat with the agent; it only touches the canvas when you ask
- Agent edits incrementally: add, update, delete nodes; add or delete edges; clear the canvas
- Agent turns a description into nodes and edges on a real Vue Flow canvas
- Existing nodes are preserved when you refine the graph
- Add nodes by hand: choose input / task / output, then click **Add node**, or double-click the canvas
- Rename a node by double-clicking it, edit an edge label by double-clicking the edge
- Select nodes/edges and delete them with **Delete selected** or Delete / Backspace
- Toonflow-style cards: title bar above, node body below, round input/output ports on the left and right
- Edges are solid bezier curves, not animated marching ants
- Multiple projects: create, rename, switch and delete
- All data (projects, graphs, viewports, activity) stored in browser localStorage
- Import / export a project graph as JSON
- Drag, zoom, pan, connect and delete nodes like a normal Vue Flow editor
- Tidy layout and fit-view helpers
- English / Chinese UI with persisted language
- GitHub-style palette: green primary buttons, blue links, GitHub borders and background
- Single HTML page, no build step, no framework setup

## Dependencies

Browser builds are vendored inside this tool:

    web/tools/flow-agent/vendor/vue.global.prod.js
    web/tools/flow-agent/vendor/vue-flow-core.iife.js
    web/tools/flow-agent/vendor/vue-flow-core.css
    web/tools/flow-agent/vendor/vue-flow-theme.css
    web/tools/flow-agent/vendor/vue-flow-background.iife.js
    web/tools/flow-agent/vendor/vue-flow-minimap.iife.js
    web/tools/flow-agent/vendor/vue-flow-minimap.css

Versions: Vue 3.5.x and @vue-flow/core 1.48.x. Load order is Vue, Vue Flow core, background, minimap.

No package.json and no build step are used by the page.

## Live

https://chat.xutongbao.top/ai-tools/tools/flow-agent/index.html

## Usage

1. Open the page and enter a DeepSeek API key.
2. Optionally change the base URL (default `https://api.deepseek.com`) and model.
3. Chat normally, or describe a flow, for example: "Build a support triage flow: intake → classify → billing or tech → human review."
4. Press **Send**. A greeting or question gets a normal reply and leaves the canvas alone; a graph request applies the edits.
5. Ask for changes in plain language, e.g. "delete the classify node", "rename n1 to Intake", "connect review to done".
6. Drag nodes to adjust, or connect handles manually. New edges are solid bezier curves.
7. Add nodes yourself with the type selector and **Add node**, or double-click an empty spot on the canvas. Double-click a node to rename it, double-click an edge to edit its label, and use **Delete selected** to remove a selection.
8. Use the project selector to keep separate graphs.

## Privacy

- The API key is stored only in this browser's localStorage.
- Requests go directly from the browser to the configured base URL.
- No key or project data is sent anywhere else.

If the browser blocks the request because of CORS, point the base URL at a proxy you control.

## Technical notes

- Vue is loaded from `vendor/vue.global.prod.js` (global build with runtime compiler).
- Vue Flow is loaded from its official IIFE builds and shares the global `Vue`.
- The agent is asked for one JSON object: `reply` plus optional `actions[]`. Supported ops: `add_node`, `update_node`, `delete_node`, `add_edge`, `delete_edge`, `clear`.
- Actions are applied in order to the current graph; ids are sanitized (an exact node label also resolves), edges to missing nodes are ignored, duplicates are skipped and the result is capped at 40 nodes / 80 edges. A duplicate `add_node` id updates the existing node.
- A full `nodes[]` / `edges[]` replacement is still accepted, but an empty `nodes` array is treated as "no change" so a chat turn cannot wipe the canvas. Use the `clear` action to empty it.
- Chat turns omit actions; if the model answers in plain prose instead, the whole answer is shown as the reply and the canvas is left untouched.
- The last 12 chat turns are sent as context, so follow-ups like "delete the second node" work.
- Edges are Vue Flow `default` (cubic bezier) edges with `animated: false` and no dash pattern; older saved smoothstep edges are converted on load.
- Nodes are custom Vue components: a title row plus a card, with `<Handle type="target">` on the left and `<Handle type="source">` on the right. The built-in node box styles are neutralized so the 220 px card owns the visuals.
- Manually added nodes are positioned by converting screen coordinates through the current viewport, so the toolbar button lands near the canvas center and double-click lands at the cursor. Toolbar adds shift right until they no longer overlap an existing card.
- State is saved to `flow-agent:state` in localStorage with a 300 ms debounce.
- The vendored Vue Flow IIFE has a one-line patch: its `isDev()` helper referenced an undefined `production` identifier (a packaging issue in 1.48.2) and threw in the console. The vendored copy now treats the bundle as production. No other code was changed.
- Opening `index.html` directly with `file://` works for the editor, but browsers may block API calls from a `null` origin. Use the served URL for the agent.
