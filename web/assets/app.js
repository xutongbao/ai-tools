(function () {
  var DATA = window.AI_TOOLS || [];
  var FAV_KEY = 'ai-tools:favorites';
  var LAST_KEY = 'ai-tools:last';
  var LANG_KEY = 'ai-tools:lang';
  var WIDTH_KEY = 'ai-tools:sidebarWidth';

  var I18N = {
    en: {
      brandSub: 'Developer tools',
      search: 'Search tools…',
      favorites: 'Favorites',
      noMatch: 'No matching tools',
      toolCount: function (n) { return n + (n === 1 ? ' tool' : ' tools'); },
      welcomeDesc: 'Pick a tool from the left to get started.',
      welcomeHint: 'Each tool is a standalone HTML page and can be opened directly.',
      selectTool: 'Select a tool',
      openNew: 'Open in new window ↗',
      toggleMenu: 'Toggle menu',
      langLabel: '中文',
      langTitle: 'Switch to Chinese',
      favAdd: 'Add to favorites',
      favRemove: 'Remove from favorites',
      resize: 'Drag to resize'
    },
    zh: {
      brandSub: '开发者小工具集',
      search: '搜索工具…',
      favorites: '收藏',
      noMatch: '没有匹配的工具',
      toolCount: function (n) { return n + ' 个工具'; },
      welcomeDesc: '从左侧选择一个工具开始。',
      welcomeHint: '每个工具都是独立 HTML，也可以直接双击打开。',
      selectTool: '选择一个工具',
      openNew: '新窗口打开 ↗',
      toggleMenu: '收起菜单',
      langLabel: 'EN',
      langTitle: 'Switch to English',
      favAdd: '收藏',
      favRemove: '取消收藏',
      resize: '拖动调整宽度'
    }
  };

  var menuEl = document.getElementById('menu');
  var searchEl = document.getElementById('search');
  var frameEl = document.getElementById('frame');
  var welcomeEl = document.getElementById('welcome');
  var crumbEl = document.getElementById('crumb');
  var openDirectEl = document.getElementById('open-direct');
  var countEl = document.getElementById('count');
  var langBtn = document.getElementById('lang');
  var toggleBtn = document.getElementById('toggle');
  var sidebarEl = document.getElementById('sidebar');
  var resizerEl = document.getElementById('resizer');
  var brandSubEl = document.getElementById('brand-sub');
  var welcomeDescEl = document.getElementById('welcome-desc');
  var welcomeHintEl = document.getElementById('welcome-hint');

  var lang = loadJSON(LANG_KEY, 'en');
  if (lang !== 'zh' && lang !== 'en') lang = 'en';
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

  function t(k) {
    var d = I18N[lang] || I18N.en;
    return d[k] != null ? d[k] : I18N.en[k];
  }

  var allTools = [];
  DATA.forEach(function (cat) {
    (cat.tools || []).forEach(function (tool) {
      allTools.push({ tool: tool, category: cat });
    });
  });

  function toolById(id) {
    for (var i = 0; i < allTools.length; i++) {
      if (allTools[i].tool.id === id) return allTools[i].tool;
    }
    return null;
  }

  function toolName(tool) {
    return lang === 'zh' ? tool.name : (tool.nameEn || tool.name);
  }

  function toolDesc(tool) {
    return lang === 'zh' ? tool.desc : (tool.descEn || tool.desc);
  }

  function catTitle(cat) {
    return lang === 'zh' ? cat.category : (cat.categoryEn || cat.category);
  }

  function isFav(id) { return favorites.indexOf(id) !== -1; }

  function toggleFav(id) {
    var i = favorites.indexOf(id);
    if (i === -1) favorites.push(id); else favorites.splice(i, 1);
    saveJSON(FAV_KEY, favorites);
    render();
  }

  function match(item) {
    if (!query) return true;
    var tool = item.tool;
    var q = query.toLowerCase();
    var hay = (toolName(tool) + ' ' + (toolDesc(tool) || '') + ' ' + (tool.tags || []).join(' ') + ' ' + catTitle(item.category)).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function toolRow(item) {
    var tool = item.tool;
    var row = document.createElement('div');
    row.className = 'tool-row' + (tool.id === activeId ? ' active' : '');
    row.setAttribute('role', 'button');
    row.tabIndex = 0;

    var star = document.createElement('button');
    star.className = 'star' + (isFav(tool.id) ? ' on' : '');
    star.title = isFav(tool.id) ? t('favRemove') : t('favAdd');
    star.textContent = isFav(tool.id) ? '★' : '☆';
    star.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleFav(tool.id);
    });

    var label = document.createElement('div');
    label.className = 'tool-label';
    var name = document.createElement('span');
    name.className = 'tool-name';
    name.textContent = toolName(tool);
    name.title = toolName(tool);
    label.appendChild(name);

    var descText = toolDesc(tool);
    if (descText) {
      var d = document.createElement('span');
      d.className = 'tool-desc';
      d.textContent = descText;
      d.title = descText;
      label.appendChild(d);
    }

    row.appendChild(star);
    row.appendChild(label);
    row.title = toolName(tool) + (descText ? ' — ' + descText : '');
    row.addEventListener('click', function () { openTool(tool.id); });
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTool(tool.id);
      }
    });
    return row;
  }

  function categoryBlock(title, icon, items) {
    if (!items.length) return null;
    var sec = document.createElement('section');
    sec.className = 'group';

    var head = document.createElement('button');
    head.className = 'group-head';
    head.innerHTML = '<span class="group-icon">' + (icon || '') + '</span><span class="group-title"></span><span class="chev">▾</span>';
    head.querySelector('.group-title').textContent = title;
    head.title = title;

    var body = document.createElement('div');
    body.className = 'group-body';
    items.forEach(function (item) { body.appendChild(toolRow(item)); });

    head.addEventListener('click', function () { sec.classList.toggle('closed'); });
    sec.appendChild(head);
    sec.appendChild(body);
    return sec;
  }

  function render() {
    menuEl.innerHTML = '';

    var favItems = favorites.map(function (id) {
      for (var i = 0; i < allTools.length; i++) {
        if (allTools[i].tool.id === id) return allTools[i];
      }
      return null;
    }).filter(Boolean).filter(match);

    var favBlock = categoryBlock(t('favorites'), '★', favItems);
    if (favBlock) menuEl.appendChild(favBlock);

    DATA.forEach(function (cat) {
      var items = (cat.tools || []).map(function (tool) {
        return { tool: tool, category: cat };
      }).filter(match);
      var block = categoryBlock(catTitle(cat), cat.icon, items);
      if (block) menuEl.appendChild(block);
    });

    if (!menuEl.children.length) {
      var empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = t('noMatch');
      menuEl.appendChild(empty);
    }

    var countFn = t('toolCount');
    countEl.textContent = typeof countFn === 'function' ? countFn(allTools.length) : allTools.length;
  }

  function openTool(id, push) {
    var tool = toolById(id);
    if (!tool) return;
    activeId = id;
    frameEl.src = tool.path;
    frameEl.hidden = false;
    welcomeEl.hidden = true;
    crumbEl.textContent = toolName(tool);
    openDirectEl.href = tool.path;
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
    crumbEl.textContent = t('selectTool');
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

  function applyWidth(w) {
    document.documentElement.style.setProperty('--sidebar-w', w + 'px');
  }

  function applyLang() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.body.dataset.lang = lang;
    brandSubEl.textContent = t('brandSub');
    searchEl.placeholder = t('search');
    langBtn.textContent = t('langLabel');
    langBtn.title = t('langTitle');
    welcomeDescEl.textContent = t('welcomeDesc');
    welcomeHintEl.textContent = t('welcomeHint');
    toggleBtn.title = t('toggleMenu');
    resizerEl.title = t('resize');
    openDirectEl.textContent = t('openNew');
    if (!activeId) crumbEl.textContent = t('selectTool');
    render();
  }

  var savedWidth = loadJSON(WIDTH_KEY, 280);
  if (typeof savedWidth !== 'number' || savedWidth < 200 || savedWidth > 480) savedWidth = 280;
  applyWidth(savedWidth);

  var rafId = 0;
  var pendingWidth = 0;

  function flushWidth() {
    rafId = 0;
    applyWidth(pendingWidth);
  }

  resizerEl.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    if (resizerEl.setPointerCapture) {
      try { resizerEl.setPointerCapture(e.pointerId); } catch (err) {}
    }
    var startX = e.clientX;
    var startW = sidebarEl.getBoundingClientRect().width;
    document.body.classList.add('resizing');

    function onMove(ev) {
      var w = Math.max(200, Math.min(480, startW + ev.clientX - startX));
      pendingWidth = w;
      if (!rafId) rafId = requestAnimationFrame(flushWidth);
    }

    function onUp() {
      document.body.classList.remove('resizing');
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      applyWidth(pendingWidth || sidebarEl.getBoundingClientRect().width);
      saveJSON(WIDTH_KEY, Math.round(sidebarEl.getBoundingClientRect().width));
      resizerEl.removeEventListener('pointermove', onMove);
      resizerEl.removeEventListener('pointerup', onUp);
      resizerEl.removeEventListener('pointercancel', onUp);
    }

    resizerEl.addEventListener('pointermove', onMove);
    resizerEl.addEventListener('pointerup', onUp);
    resizerEl.addEventListener('pointercancel', onUp);
  });

  searchEl.addEventListener('input', function () {
    query = searchEl.value.trim();
    render();
  });

  langBtn.addEventListener('click', function () {
    lang = lang === 'en' ? 'zh' : 'en';
    saveJSON(LANG_KEY, lang);
    applyLang();
  });

  toggleBtn.addEventListener('click', function () {
    document.body.classList.toggle('collapsed');
  });

  window.addEventListener('hashchange', fromHash);

  applyLang();
  fromHash();
})();
