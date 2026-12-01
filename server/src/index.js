const express = require('express');
const path = require('path');
const fs = require('fs');
const vm = require('vm');

const app = express();
const PORT = process.env.PORT || 8787;
const WEB = path.join(__dirname, '..', '..', 'web');

app.use(express.json({ limit: '256kb' }));
app.use(express.static(WEB));

function readTools() {
  const file = path.join(WEB, 'tools.js');
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { timeout: 1000 });
  return sandbox.window.AI_TOOLS || [];
}

app.get('/api/tools', (req, res) => {
  try {
    res.json(readTools());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.use('/api/tools/craft-lite', require('../tools/craft-lite'));

app.listen(PORT, () => {
  console.log('AI Tools running at http://127.0.0.1:' + PORT);
});
