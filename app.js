(function () {
  'use strict';

  /* ==================== 基础工具 ==================== */
  const TOPICS = Array.isArray(window.TOPICS) ? window.TOPICS : [];
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const STORAGE = {
    mastered: 'c-exam-mastered-v1',
    theme: 'c-exam-theme-v1',
    last: 'c-exam-last-v1'
  };

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  const escapeAttr = escapeHtml;

  const inlineCode = (text) =>
    escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* localStorage 不可用时静默降级 */
    }
  }

  /* ==================== 状态 ==================== */
  const topicMap = new Map();
  const indexById = new Map();
  TOPICS.forEach((t, i) => {
    topicMap.set(t.id, t);
    indexById.set(t.id, i);
  });

  const groups = [];
  const groupMap = new Map();
  TOPICS.forEach((t) => {
    if (!groupMap.has(t.category)) {
      const g = { name: t.category, items: [] };
      groupMap.set(t.category, g);
      groups.push(g);
    }
    groupMap.get(t.category).items.push(t);
  });

  const savedMastered = loadJSON(STORAGE.mastered, []);
  const state = {
    currentId: null,
    query: '',
    mastered: new Set(Array.isArray(savedMastered) ? savedMastered : [])
  };

  /* ==================== DOM ==================== */
  const sidebar = $('#sidebar');
  const overlay = $('#overlay');
  const nav = $('#nav');
  const content = $('#content');
  const scroll = $('#scroll');
  const searchInput = $('#searchInput');
  const progressText = $('#progressText');
  const progressFill = $('#progressFill');
  const crumbCat = $('#crumbCat');
  const crumbTitle = $('#crumbTitle');

  /* ==================== 图标 ==================== */
  const CHECK_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>';
  const COPY_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  const CHEVRON_ICON = '<svg class="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  /* ==================== 代码高亮 ==================== */
  const KEYWORDS = [
    'auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do',
    'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if',
    'inline', 'int', 'long', 'register', 'restrict', 'return', 'short',
    'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union',
    'unsigned', 'void', 'volatile', 'while'
  ].join('|');

  const TOKEN_RE = new RegExp(
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)' +
    '|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')' +
    '|(^[ \\t]*#[^\\n]*)' +
    '|\\b(' + KEYWORDS + ')\\b' +
    '|\\b([A-Za-z_]\\w*)(?=\\s*\\()' +
    '|\\b(0[xX][0-9a-fA-F]+|\\d+(?:\\.\\d+)?)\\b',
    'gm'
  );

  function highlightC(code) {
    let out = '';
    let last = 0;
    let match;
    TOKEN_RE.lastIndex = 0;

    while ((match = TOKEN_RE.exec(code)) !== null) {
      out += escapeHtml(code.slice(last, match.index));
      let cls = 'tok-num';
      if (match[1]) cls = 'tok-comment';
      else if (match[2]) cls = 'tok-string';
      else if (match[3]) cls = 'tok-pre';
      else if (match[4]) cls = 'tok-key';
      else if (match[5]) cls = 'tok-fn';
      out += '<span class="' + cls + '">' + escapeHtml(match[0]) + '</span>';
      last = match.index + match[0].length;
    }
    out += escapeHtml(code.slice(last));
    return out;
  }

  /* ==================== 目录渲染 ==================== */
  function navItemHTML(topic) {
    const idx = indexById.get(topic.id) + 1;
    const mastered = state.mastered.has(topic.id);
    return (
      '<button class="nav-item' + (mastered ? ' mastered' : '') + '" data-id="' + escapeAttr(topic.id) + '" title="' + escapeAttr(topic.title) + '">' +
        '<span class="nav-no">' + String(idx).padStart(2, '0') + '</span>' +
        '<span class="nav-title">' + escapeHtml(topic.title) + '</span>' +
        '<span class="nav-check">✓</span>' +
      '</button>'
    );
  }

  function renderNav() {
    nav.innerHTML = groups.map((g) =>
      '<section class="nav-group" data-cat="' + escapeAttr(g.name) + '">' +
        '<button class="nav-group-head" aria-expanded="true">' +
          '<span class="nav-dot"></span>' +
          '<span class="nav-cat">' + escapeHtml(g.name) + '</span>' +
          '<span class="nav-count">' + g.items.length + '</span>' +
          CHEVRON_ICON +
        '</button>' +
        '<div class="nav-items">' + g.items.map(navItemHTML).join('') + '</div>' +
      '</section>'
    ).join('') +
    '<div class="nav-empty" id="navEmpty" hidden>没有找到匹配的题型</div>';
  }

  /* ==================== 搜索 ==================== */
  function applySearch(raw) {
    const query = String(raw || '').trim().toLowerCase();
    state.query = query;
    let visibleGroups = 0;

    $$('.nav-group', nav).forEach((groupEl) => {
      let visibleItems = 0;
      $$('.nav-item', groupEl).forEach((itemEl) => {
        const topic = topicMap.get(itemEl.dataset.id);
        if (!topic) return;
        const haystack = [
          topic.title,
          topic.category,
          topic.desc,
          (topic.tags || []).join(' '),
          topic.code,
          (topic.tips || []).join(' ')
        ].join(' ').toLowerCase();
        const show = !query || haystack.includes(query);
        itemEl.hidden = !show;
        if (show) visibleItems++;
      });

      groupEl.hidden = visibleItems === 0;
      if (visibleItems > 0) {
        visibleGroups++;
        if (query) {
          groupEl.classList.remove('collapsed');
          const head = $('.nav-group-head', groupEl);
          if (head) head.setAttribute('aria-expanded', 'true');
        }
      }
    });

    const empty = $('#navEmpty');
    if (empty) empty.hidden = visibleGroups > 0;
  }

  /* ==================== 学习进度 ==================== */
  function updateProgress() {
    const total = TOPICS.length;
    let done = 0;
    TOPICS.forEach((t) => { if (state.mastered.has(t.id)) done++; });
    progressText.textContent = done + ' / ' + total;
    progressFill.style.width = total ? (done / total * 100).toFixed(2) + '%' : '0%';
  }

  function refreshMasterUI() {
    const isDone = state.mastered.has(state.currentId);
    const btn = $('#masterBtn');
    if (btn) {
      btn.classList.toggle('done', isDone);
      btn.innerHTML = CHECK_ICON + '<span>' + (isDone ? '已掌握' : '标记已掌握') + '</span>';
    }
    $$('.nav-item', nav).forEach((el) => {
      el.classList.toggle('mastered', state.mastered.has(el.dataset.id));
    });
    updateProgress();
  }

  function toggleMaster() {
    if (!state.currentId) return;
    if (state.mastered.has(state.currentId)) state.mastered.delete(state.currentId);
    else state.mastered.add(state.currentId);
    saveJSON(STORAGE.mastered, Array.from(state.mastered));
    refreshMasterUI();
  }

  /* ==================== 题目渲染 ==================== */
  function pagerHTML(prev, next) {
    const prevHtml = prev
      ? '<button class="pager-btn prev" data-id="' + escapeAttr(prev.id) + '">' +
          '<span class="pager-label">← 上一题</span>' +
          '<span class="pager-title">' + escapeHtml(prev.title) + '</span>' +
        '</button>'
      : '<button class="pager-btn prev" disabled><span class="pager-label">← 上一题</span><span class="pager-title">已经是第一题</span></button>';

    const nextHtml = next
      ? '<button class="pager-btn next" data-id="' + escapeAttr(next.id) + '">' +
          '<span class="pager-label">下一题 →</span>' +
          '<span class="pager-title">' + escapeHtml(next.title) + '</span>' +
        '</button>'
      : '<button class="pager-btn next" disabled><span class="pager-label">下一题 →</span><span class="pager-title">已经是最后一题</span></button>';

    return '<div class="pager">' + prevHtml + nextHtml + '</div>';
  }

  /* ==================== 存储单位换算器 ==================== */
  const STORAGE_UNITS = [
    { id: 'bit', label: 'bit（位）', factor: 1 / 8 },
    { id: 'B', label: 'Byte（字节）', factor: 1 },
    { id: 'KB', label: 'KB（千字节）', factor: Math.pow(1024, 1) },
    { id: 'MB', label: 'MB（兆字节）', factor: Math.pow(1024, 2) },
    { id: 'GB', label: 'GB（吉字节）', factor: Math.pow(1024, 3) },
    { id: 'TB', label: 'TB（太字节）', factor: Math.pow(1024, 4) },
    { id: 'PB', label: 'PB（拍字节）', factor: Math.pow(1024, 5) }
  ];

  function formatStorageNumber(n) {
    if (!Number.isFinite(n)) return '—';
    if (n === 0) return '0';
    const abs = Math.abs(n);
    if (abs >= 1e15 || abs < 1e-4) return n.toExponential(4);
    return n.toLocaleString('zh-CN', { maximumFractionDigits: 6 });
  }

  function unitOptions(selected) {
    return STORAGE_UNITS.map((u) =>
      '<option value="' + u.id + '"' + (u.id === selected ? ' selected' : '') + '>' + u.label + '</option>'
    ).join('');
  }

  function unitConverterHTML() {
    return '<div class="unit-converter" id="unitConverter">' +
      '<div class="converter-head">' +
        '<div><span class="mini-label">动手换算</span><h3>存储单位换算器</h3></div>' +
        '<span class="unit-chip">1 Byte = 8 bit</span>' +
      '</div>' +
      '<div class="converter-form">' +
        '<div class="conv-field"><label for="convValue">数值</label><input id="convValue" type="number" value="1" min="0" step="any" inputmode="decimal"></div>' +
        '<div class="conv-field"><label for="convFrom">从</label><select id="convFrom">' + unitOptions('GB') + '</select></div>' +
        '<div class="conv-eq">=</div>' +
        '<div class="conv-field conv-result-field"><span class="conv-label">结果</span><output id="convResult" aria-live="polite">1024</output></div>' +
        '<div class="conv-field"><label for="convTo">到</label><select id="convTo">' + unitOptions('MB') + '</select></div>' +
      '</div>' +
      '<div class="conv-breakdown" id="convBreakdown"></div>' +
      '<div class="conv-presets">' +
        '<button type="button" class="conv-preset" data-value="1" data-from="GB" data-to="MB">1 GB → MB</button>' +
        '<button type="button" class="conv-preset" data-value="1" data-from="MB" data-to="KB">1 MB → KB</button>' +
        '<button type="button" class="conv-preset" data-value="1" data-from="B" data-to="bit">1 Byte → bit</button>' +
        '<button type="button" class="conv-preset" data-value="1" data-from="TB" data-to="GB">1 TB → GB</button>' +
      '</div>' +
      '<p class="conv-note">本换算器按 1024 进制：1 KB = 1024 B。网络带宽中的 Mbps 是“兆比特每秒”，要除以 8 才是 MB/s。</p>' +
      '<div class="unit-compare">' +
        '<div class="compare-card"><h4>厂商标称 1 TB</h4><p><b>1,000,000,000,000 B</b><br>按 1000 进制计算</p></div>' +
        '<div class="compare-card"><h4>系统按 1024 显示</h4><p><b>约 0.909 TiB ≈ 931 GiB</b><br>所以看起来“少了”</p></div>' +
      '</div>' +
    '</div>';
  }

  function initUnitConverter() {
    const root = $('#unitConverter');
    if (!root) return;

    const valueEl = $('#convValue');
    const fromEl = $('#convFrom');
    const toEl = $('#convTo');
    const resultEl = $('#convResult');
    const breakdownEl = $('#convBreakdown');
    const unitById = new Map(STORAGE_UNITS.map((u) => [u.id, u]));

    function update() {
      const value = parseFloat(valueEl.value);
      const from = unitById.get(fromEl.value);
      const to = unitById.get(toEl.value);
      if (!from || !to || !Number.isFinite(value) || value < 0) {
        resultEl.textContent = '—';
        breakdownEl.innerHTML = '';
        return;
      }

      const bytes = value * from.factor;
      resultEl.textContent = formatStorageNumber(bytes / to.factor);

      breakdownEl.innerHTML = STORAGE_UNITS.map((u) => {
        const text = formatStorageNumber(bytes / u.factor);
        return '<div class="conv-unit" title="' + escapeAttr(text + ' ' + u.id) + '"><span>' + u.id + '</span><b>' + text + '</b></div>';
      }).join('');
    }

    valueEl.addEventListener('input', update);
    fromEl.addEventListener('change', update);
    toEl.addEventListener('change', update);

    root.querySelectorAll('.conv-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        valueEl.value = btn.dataset.value;
        fromEl.value = btn.dataset.from;
        toEl.value = btn.dataset.to;
        update();
      });
    });

    update();
  }

  function renderExtra(topic) {
    let html = '';
    if (topic.visual) {
      html += '<section class="block visual-block">' + topic.visual + '</section>';
    }
    if (topic.widget === 'unit-converter') {
      html += '<section class="block visual-block">' + unitConverterHTML() + '</section>';
    }
    return html;
  }
  function renderTopic(topic) {
    const idx = indexById.get(topic.id);
    const number = idx + 1;
    const prev = idx > 0 ? TOPICS[idx - 1] : null;
    const next = idx < TOPICS.length - 1 ? TOPICS[idx + 1] : null;
    const stars = '★'.repeat(topic.level) + '☆'.repeat(Math.max(0, 3 - topic.level));

    content.innerHTML =
      '<div class="topic-head">' +
        '<div class="eyebrow">' +
          '<span class="chip">' + escapeHtml(topic.category) + '</span>' +
          '<span class="topic-index">第 ' + String(number).padStart(2, '0') + ' 题</span>' +
          '<span class="level-stars" title="重要程度">' + stars + '</span>' +
        '</div>' +
        '<h1>' + escapeHtml(topic.title) + '</h1>' +
        '<p class="lede">' + inlineCode(topic.desc) + '</p>' +
        '<div class="meta-row">' +
          '<button class="master-btn' + (state.mastered.has(topic.id) ? ' done' : '') + '" id="masterBtn" type="button">' +
            CHECK_ICON + '<span>' + (state.mastered.has(topic.id) ? '已掌握' : '标记已掌握') + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      renderExtra(topic) +
      '<section class="block">' +
        '<div class="block-head"><h2>代码实现</h2><span class="hint">C99</span></div>' +
        '<div class="code-card">' +
          '<div class="code-head">' +
            '<div class="code-dots"><i></i><i></i><i></i></div>' +
            '<span class="code-lang">C / C99</span>' +
            '<button class="copy-btn" id="copyBtn" type="button" aria-label="复制代码">' +
              COPY_ICON + '<span>复制</span>' +
            '</button>' +
          '</div>' +
          '<pre><code>' + highlightC(topic.code) + '</code></pre>' +
        '</div>' +
      '</section>' +
      '<section class="block">' +
        '<div class="block-head"><h2>关键点 / 易错点</h2></div>' +
        '<ul class="tips">' +
          (topic.tips || []).map((tip) => '<li>' + inlineCode(tip) + '</li>').join('') +
        '</ul>' +
      '</section>' +
      pagerHTML(prev, next);

    initUnitConverter();

    crumbCat.textContent = topic.category;
    crumbTitle.textContent = topic.title;
    document.title = topic.title + ' · C 语言题型速查';
  }

  function selectTopic(id, options) {
    const opts = options || {};
    const topic = topicMap.get(id);
    if (!topic) return;

    state.currentId = id;
    $$('.nav-item', nav).forEach((el) => {
      const isActive = el.dataset.id === id;
      el.classList.toggle('active', isActive);
      if (isActive) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });

    const activeItem = $$('.nav-item', nav).find((el) => el.dataset.id === id);
    if (activeItem) activeItem.scrollIntoView({ block: 'nearest' });

    renderTopic(topic);
    refreshMasterUI();

    if (opts.pushHash !== false && location.hash !== '#' + id) {
      location.hash = id;
    }
    if (opts.scrollTop !== false) {
      scroll.scrollTo({ top: 0, behavior: 'auto' });
    }

    saveJSON(STORAGE.last, id);
    closeSidebar();
  }

  /* ==================== 复制代码 ==================== */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      /* 继续尝试降级方案 */
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (err) {
      return false;
    }
  }

  async function handleCopy(btn) {
    const topic = topicMap.get(state.currentId);
    if (!topic) return;
    const ok = await copyText(topic.code);
    const label = btn.querySelector('span');
    if (ok) {
      btn.classList.add('copied');
      if (label) label.textContent = '已复制';
      setTimeout(() => {
        btn.classList.remove('copied');
        if (label) label.textContent = '复制';
      }, 1600);
    } else {
      if (label) label.textContent = '复制失败';
      setTimeout(() => { if (label) label.textContent = '复制'; }, 1600);
    }
  }

  /* ==================== 主题 ==================== */
  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem(STORAGE.theme, theme); } catch (err) { /* ignore */ }
    }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE.theme); } catch (err) { /* ignore */ }
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved, false);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark ? 'dark' : 'light', false);
    }
  }

  /* ==================== 移动端侧栏 ==================== */
  function openSidebar() {
    sidebar.classList.add('open');
    if (window.innerWidth < 1024) overlay.classList.add('show');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
  }

  /* ==================== 上下题 ==================== */
  function goRelative(delta) {
    if (!state.currentId) return;
    const idx = indexById.get(state.currentId);
    const target = TOPICS[idx + delta];
    if (target) selectTopic(target.id);
  }

  /* ==================== 事件绑定 ==================== */
  nav.addEventListener('click', (e) => {
    const head = e.target.closest('.nav-group-head');
    if (head) {
      const group = head.closest('.nav-group');
      group.classList.toggle('collapsed');
      head.setAttribute('aria-expanded', String(!group.classList.contains('collapsed')));
      return;
    }
    const item = e.target.closest('.nav-item');
    if (item) selectTopic(item.dataset.id);
  });

  content.addEventListener('click', (e) => {
    const masterBtn = e.target.closest('#masterBtn');
    if (masterBtn) { toggleMaster(); return; }

    const copyBtn = e.target.closest('#copyBtn');
    if (copyBtn) { handleCopy(copyBtn); return; }

    const pager = e.target.closest('.pager-btn[data-id]');
    if (pager) selectTopic(pager.dataset.id);
  });

  searchInput.addEventListener('input', () => applySearch(searchInput.value));

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      applySearch('');
      searchInput.blur();
    }
  });

  $('#menuBtn').addEventListener('click', openSidebar);
  $('#sidebarClose').addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);
  $('#randomBtn').addEventListener('click', () => {
    if (TOPICS.length < 2) return;
    let id;
    do {
      id = TOPICS[Math.floor(Math.random() * TOPICS.length)].id;
    } while (id === state.currentId);
    selectTopic(id);
  });

  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });

  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (id && id !== state.currentId && topicMap.has(id)) {
      selectTopic(id, { pushHash: false });
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeSidebar();
  });

  document.addEventListener('keydown', (e) => {
    const target = e.target;
    const typing = target && (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable
    );

    if (e.key === '/' && !typing) {
      e.preventDefault();
      openSidebar();
      searchInput.focus();
      searchInput.select();
      return;
    }

    if (e.key === 'Escape') {
      closeSidebar();
      if (document.activeElement === searchInput) {
        searchInput.value = '';
        applySearch('');
        searchInput.blur();
      }
      return;
    }

    if (e.altKey && e.key === 'ArrowLeft') {
      e.preventDefault();
      goRelative(-1);
    } else if (e.altKey && e.key === 'ArrowRight') {
      e.preventDefault();
      goRelative(1);
    }
  });

  /* ==================== 启动 ==================== */
  function init() {
    initTheme();
    renderNav();

    $('#totalCount').textContent = TOPICS.length;
    updateProgress();

    let initialId = null;
    const hashId = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (hashId && topicMap.has(hashId)) {
      initialId = hashId;
    } else {
      const lastId = loadJSON(STORAGE.last, null);
      if (lastId && topicMap.has(lastId)) initialId = lastId;
    }
    if (!initialId && TOPICS.length) initialId = TOPICS[0].id;

    if (initialId) selectTopic(initialId, { pushHash: false, scrollTop: false });

    applySearch('');
    if (window.innerWidth < 1024) closeSidebar();
  }

  init();
})();


