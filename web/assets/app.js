(function () {
  var DATA = window.AI_TOOLS || [];
  var FAV_KEY = 'ai-tools:favorites';
  var LAST_KEY = 'ai-tools:last';
  var THEME_KEY = 'ai-tools:theme';

  var menuEl = document.getElementById('menu');
  var searchEl = document.getElementById('search');
  var frameEl = document.getElementById('frame');
  var welcomeEl = document.getElementById('welcome');
  var crumbEl = document.getElementById('crumb');
  var openDirectEl = document.getElementById('open-direct');
  var countEl = document.getElementById('count');
  var themeBtn = document.getElementById('theme');
  var toggleBtn = document.getElementById('toggle');

  var favorites = loadJSON(FAV_KEY, []);
  var activeId = null;
  var query = '';

  function loadJSON(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, v) {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {}
  }

  var allTools = [];
  DATA.forEach(function (cat) {
    (cat.tools || []).forEach(function (t) {
      allTools.push(Object.assign({ category: cat.category, icon: cat.icon }, t));
    });
  });

  function toolById(id) {
    for (var i = 0; i < allTools.length; i++) {
      if (allTools[i].id === id) return allTools[i];
    }
    return null;
  }

  function isFav(id) { return favorites.indexOf(id) !== -1; }

  function toggleFav(id) {
    var i = favorites.indexOf(id);
    if (i === -1) favorites.push(id); else favorites.splice(i, 1);
    saveJSON(FAV_KEY, favorites);
    render();
  }

  function match(t) {
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = (t.name + ' ' + (t.desc || '') + ' ' + (t.tags || []).join(' ') + ' ' + t.category).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function toolRow(t) {
    var row = document.createElement('div');
    row.className = 'tool-row' + (t.id === activeId ? ' active' : '');
    row.setAttribute('role', 'button');
    row.tabIndex = 0;

    var star = document.createElement('button');
    star.className = 'star' + (isFav(t.id) ? ' on' : '');
    star.title = isFav(t.id) ? '取消收藏' : '收藏';
    star.textContent = isFav(t.id) ? '★' : '☆';
    star.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleFav(t.id);
    });

    var label = document.createElement('div');
    label.className = 'tool-label';
    var name = document.createElement('span');
    name.className = 'tool-name';
    name.textContent = t.name;
    label.appendChild(name);
    if (t.desc) {
      var d = document.createElement('span');
      d.className = 'tool-desc';
      d.textContent = t.desc;
      label.appendChild(d);
    }

    row.appendChild(star);
    row.appendChild(label);
    row.addEventListener('click', function () { openTool(t.id); });
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTool(t.id);
      }
    });
    return row;
  }

  function categoryBlock(title, icon, tools) {
    if (!tools.length) return null;
    var sec = document.createElement('section');
    sec.className = 'group';

    var head = document.createElement('button');
    head.className = 'group-head';
    head.innerHTML = '<span class="group-icon">' + (icon || '') + '</span><span class="group-title"></span><span class="chev">▾</span>';
    head.querySelector('.group-title').textContent = title;

    var body = document.createElement('div');
    body.className = 'group-body';
    tools.forEach(function (t) { body.appendChild(toolRow(t)); });

    head.addEventListener('click', function () { sec.classList.toggle('closed'); });
    sec.appendChild(head);
    sec.appendChild(body);
    return sec;
  }

  function render() {
    menuEl.innerHTML = '';

    var favTools = favorites.map(toolById).filter(Boolean).filter(match);
    var favBlock = categoryBlock('收藏', '★', favTools);
    if (favBlock) menuEl.appendChild(favBlock);

    DATA.forEach(function (cat) {
      var tools = (cat.tools || [])
        .map(function (t) { return Object.assign({ category: cat.category, icon: cat.icon }, t); })
        .filter(match);
      var block = categoryBlock(cat.category, cat.icon, tools);
      if (block) menuEl.appendChild(block);
    });

    if (!menuEl.children.length) {
      var empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = '没有匹配的工具';
      menuEl.appendChild(empty);
    }
    countEl.textContent = allTools.length + ' 个工具';
  }

  function openTool(id, push) {
    var t = toolById(id);
    if (!t) return;
    activeId = id;
    frameEl.src = t.path;
    frameEl.hidden = false;
    welcomeEl.hidden = true;
    crumbEl.textContent = t.name;
    openDirectEl.href = t.path;
    openDirectEl.hidden = false;
    saveJSON(LAST_KEY, id);
    if (push !== false) location.hash = '#/' + encodeURIComponent(id);
    render();
  }

  function showWelcome() {
    activeId = null;
    frameEl.hidden = true;
    frameEl.removeAttribute('src');
    welcomeEl.hidden = false;
    crumbEl.textContent = '选择一个工具';
    openDirectEl.hidden = true;
    render();
  }

  function fromHash() {
    var m = location.hash.match(/^#\/(.+)$/);
    if (m) {
      var id = decodeURIComponent(m[1]);
      if (toolById(id)) { openTool(id, false); return; }
    }
    var last = loadJSON(LAST_KEY, null);
    if (last && toolById(last)) { openTool(last, false); return; }
    showWelcome();
  }

  searchEl.addEventListener('input', function () {
    query = searchEl.value.trim();
    render();
  });

  themeBtn.addEventListener('click', function () {
    var next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    document.body.dataset.theme = next;
    saveJSON(THEME_KEY, next);
  });

  toggleBtn.addEventListener('click', function () {
    document.body.classList.toggle('collapsed');
  });

  var savedTheme = loadJSON(THEME_KEY, null);
  if (savedTheme) document.body.dataset.theme = savedTheme;

  window.addEventListener('hashchange', fromHash);

  render();
  fromHash();
})();
