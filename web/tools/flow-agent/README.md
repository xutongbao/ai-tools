# Flow Agent

**English** | [简体中文](README.zh-CN.md)

Describe a workflow in plain language and let DeepSeek draw it on a Vue Flow canvas. Each node can also write its own script with DeepSeek and draw an image with Zhipu CogView. Everything runs in the browser; projects and API settings live in localStorage.

## Features

- Configure DeepSeek API key, base URL and model on the page
- Chat panel with messages on top and the composer at the bottom; Enter sends, Shift+Enter adds a new line
- Chat with the agent; it only touches the canvas when you ask
- Agent edits incrementally: add, update, delete nodes; add or delete edges; clear the canvas
- Agent can write scripts into nodes (`content`) and set image prompts
- Each node has its own AI buttons: refine its text or image prompt with DeepSeek using your own instruction, and draw an image with Zhipu
- Refine dialog lets you pick the target field (content or image prompt), see the current text, and write the instruction; there is no random scene generation
- Click a node image to open a full preview and download it
- Clicking 🖼 opens a per-node generate dialog: prompt, model, size, quality, watermark, plus an extra JSON object merged into the request; the chosen parameters are saved on that node
- The prompt can be rewritten in place with DeepSeek from the same dialog, using your instruction; only the prompt is changed before generation
- Composition dropdown (auto / full body 9:16 / half body 3:4 / close-up 1:1): it sets the size, removes conflicting framing words, and adds the framing constraints before and after the prompt. Full body works best with a short prompt of about 100 characters
- When the node content and the image prompt differ, the generate dialog shows a **Prompt source** switch and defaults to whichever field was edited or refined most recently, so an optimized prompt is not silently ignored
- Image API log: the last 30 generation calls with the exact request body (final prompt, model, size, quality, watermark, extra parameters), HTTP status, duration, response URL and errors. Open it from the status bar, the image settings panel, or the generate dialog
- Per-node editor for name, script/content and image prompt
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

1. Open the page and enter a DeepSeek API key. The default model is `deepseek-flash`; `deepseek-v4-pro`, `deepseek-chat` and `deepseek-reasoner` are also suggested.
2. Optionally change the base URL (default `https://api.deepseek.com`) and model.
3. For images: open **Image generation · Zhipu BigModel** and enter a Zhipu API key (create one at bigmodel.cn); keep the base URL `https://open.bigmodel.cn/api/paas/v4`. This panel provides defaults for every node: model (`cogview-3-flash` is free), `size` (portrait / landscape / square), `quality`, watermark, and an extra JSON object. **Image API log** in the status bar (or at the bottom of this panel) lists every call with its exact parameters, status and response.
4. Chat normally, or describe a flow, for example: "Build a support triage flow: intake → classify → billing or tech → human review."
5. Press **Send**. A greeting or question gets a normal reply and leaves the canvas alone; a graph request applies the edits.
6. Ask for changes in plain language, e.g. "write the opening scene for node n1", "delete the classify node", "connect review to done". Scripts are written into the node content.
7. Use a node's buttons: ✎ opens the editor (name, script, image prompt), ✨ opens the refine dialog (choose content or image prompt, write your instruction, then DeepSeek rewrites only that field), 🖼 opens the generate dialog. It contains every parameter for that node: the prompt, composition, model, size, quality, watermark and extra JSON — all dropdowns where a fixed list applies. Pick **Full body · 9:16** for head-to-toe shots: the size switches automatically and the framing is added before and after the prompt, dropping words such as "half body". The parameters are saved on the node, so reopening the dialog restores them. When the node content and image prompt are different, a **Prompt source** switch appears and defaults to the most recently edited/refined one; generating always saves the text shown in the dialog as the node image prompt. If the prompt is empty the node content or name is used. The **Ask DeepSeek to rewrite the prompt** row rewrites the prompt in this dialog before generating — use it instead of ✨ when the script content and the image prompt differ. Click the image on the card to preview it and download it.
8. Drag nodes to adjust, or connect handles manually. New edges are solid bezier curves.
9. Add nodes yourself with the type selector and **Add node**, or double-click an empty spot on the canvas. Double-click a node to rename it, double-click an edge to edit its label, and use **Delete selected** to remove a selection.
10. Use the project selector to keep separate graphs.

## Privacy

- Both API keys are stored only in this browser's localStorage.
- Requests go directly from the browser to the configured base URLs.
- No key or project data is sent anywhere else.
- The image API log is stored only in this browser too. It records the request body and response summary but never the `Authorization` header or the key.

If the browser blocks the request because of CORS, point the base URL at a proxy you control.

## Technical notes

- Vue is loaded from `vendor/vue.global.prod.js` (global build with runtime compiler).
- Vue Flow is loaded from its official IIFE builds and shares the global `Vue`.
- The agent is asked for one JSON object: `reply` plus optional `actions[]`. Supported ops: `add_node`, `update_node`, `delete_node`, `add_edge`, `delete_edge`, `clear`.
- Actions are applied in order to the current graph; ids are sanitized (an exact node label also resolves), edges to missing nodes are ignored, duplicates are skipped and the result is capped at 40 nodes / 80 edges. A duplicate `add_node` id updates the existing node.
- A full `nodes[]` / `edges[]` replacement is still accepted, but an empty `nodes` array is treated as "no change" so a chat turn cannot wipe the canvas. Use the `clear` action to empty it.
- Chat turns omit actions; if the model answers in plain prose instead, the whole answer is shown as the reply and the canvas is left untouched.
- The last 12 chat turns are sent as context, so follow-ups like "delete the second node" work.
- Node data carries `content` (script, up to 4000 chars), `image` (URL), `imagePrompt` (up to 500 chars), `contentUpdatedAt` / `imagePromptUpdatedAt` and `imageParams` (`model`, `size`, `quality`, `watermark`, `composition`, `extra`). All are saved in localStorage; content and image prompt are included in the agent context.
- The timestamps are set whenever the editor saves a changed field, ✨ refines a field, the agent updates a field, the in-dialog prompt is refined, or the prompt is saved during generation. The generate dialog uses them to pick the newer source when the two texts differ; with older projects that have no timestamps, the image prompt wins and the switch appears for a manual choice.
- Each generation writes one entry to `flow-agent:image-logs` in localStorage (most recent 30): timestamp, project/node, endpoint URL, the exact request body sent (including the composition-adjusted prompt and any extra JSON), HTTP status, duration, and the response as an image URL or an error body. Network failures, timeouts and empty responses are logged too. The API key is never part of the entry.
- Per-node refinement calls the same DeepSeek chat endpoint with an editing prompt: the current field, the graph context and the user's instruction. It rewrites only the selected field (content or image prompt) and explicitly avoids inventing a different scene. An empty instruction falls back to a plain polish instruction.
- The generate dialog has the same refinement for its prompt: **Ask DeepSeek to rewrite the prompt** sends the dialog's current prompt plus your instruction, writes the result back into the dialog and saves it as the node image prompt, so **Generate** uses exactly the text you just reviewed. ✨ still defaults to the script content when the node has one, which is why the in-dialog button exists.
- Image preview stores no extra data; the download button fetches the URL into a blob and saves it. If the image host blocks CORS, the image opens in a new tab for manual saving.
- The 🖼 button opens the per-node dialog; **Generate** validates the input and calls `POST {imageBaseUrl}/images/generations` with `{model, prompt, size, quality?, watermark_enabled, ...extra}`. The dialog starts from the node's saved `imageParams`, or from the global image settings for a node that has none. `prompt` always comes from the dialog; the extra JSON cannot override it. `size` and `quality` are omitted when empty. The default is Zhipu BigModel with `cogview-3-flash`, which is free. Zhipu returns a temporary image URL (about 30 days); only the URL is stored, so download important images.
- `cogview-3-flash` accepts sizes such as `1024x1024`, `768x1344`, `1344x768`, `1440x720`; `glm-image` prefers `1280x1280` and the `hd` quality. The size input has suggestions for both.
- Composition works by stripping conflicting framing terms from the prompt (for example "半身构图") and adding the chosen framing both at the front and at the end. In testing, the same long, upper-body-heavy prompt still came back cropped roughly half the time, while a concise prompt of about 100 characters returned a full-body shot 5 out of 5 across `cogview-3-flash`, `cogview-4` and `glm-image`. The dialog warns when the prompt is long and the full-body composition is selected.
- `watermark_enabled` defaults to on. Turning it off requires signing the Zhipu watermark disclaimer in the console; otherwise the API may reject the request.
- The BigModel images endpoint allows browser CORS (preflight returns `Access-Control-Allow-Origin`), so no proxy is needed. Other OpenAI-compatible image APIs work if they allow CORS and return `data[0].url`.
- Edges are Vue Flow `default` (cubic bezier) edges with `animated: false` and no dash pattern; older saved smoothstep edges are converted on load.
- Nodes are custom Vue components: a title row plus a card, with `<Handle type="target">` on the left and `<Handle type="source">` on the right. The built-in node box styles are neutralized so the 220 px card owns the visuals.
- Manually added nodes are positioned by converting screen coordinates through the current viewport, so the toolbar button lands near the canvas center and double-click lands at the cursor. Toolbar adds shift right until they no longer overlap an existing card.
- State is saved to `flow-agent:state` in localStorage with a 300 ms debounce.
- The vendored Vue Flow IIFE has a one-line patch: its `isDev()` helper referenced an undefined `production` identifier (a packaging issue in 1.48.2) and threw in the console. The vendored copy now treats the bundle as production. No other code was changed.
- Opening `index.html` directly with `file://` works for the editor, but browsers may block API calls from a `null` origin. Use the served URL for the agent.
