(() => {
  'use strict';

  const STORAGE_KEY = 'zach_hub_projects_v1';
  const THEME_KEY = 'zach_hub_theme_v1';
  const SYNCED_DEFAULTS_KEY = 'zach_hub_synced_defaults_v1';

  const ACCENT_PRESETS = [
    { name: '珊瑚橙', hex: '#ea580c' },
    { name: '翡翠绿', hex: '#059669' },
    { name: '靛蓝', hex: '#4f46e5' },
    { name: '琥珀金', hex: '#d97706' },
    { name: '紫罗兰', hex: '#9333ea' },
    { name: '天青蓝', hex: '#0284c7' },
    { name: '玫红', hex: '#e11d48' },
    { name: '石墨灰', hex: '#475569' }
  ];

  const ICONS = {
    rss: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.5" fill="currentColor" stroke="none"/></svg>',
    chart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    sparkles: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
    radar: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/></svg>',
    film: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4"/></svg>',
    terminal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    globe: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    layers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    calendar: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
    smartphone: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="12" height="20" x="6" y="2" rx="2"/><path d="M10 18h4"/><path d="M9 6h6"/></svg>',
    pen: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>'
  };

  const LEGACY_URL_MIGRATIONS = {
    'https://acfun233333-boop.github.io/daily-showcase-2026-12/': 'https://daily-showcase-2026-12.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/info-feeds/': 'https://info-feeds.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/etf-turnover-tracker/': 'https://etf-turnover-tracker.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/safezone-studio/': 'https://safezone-studio.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/aigc-film-studio/': 'https://aigc-film-studio.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/weekly-showcase-2026-12/': 'https://weekly-showcase-2026-12.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/showcase-4d-2026-12/': 'https://showcase-4d-2026-12.poki-e4729b17.workers.dev/',
    'https://acfun233333-boop.github.io/snowman-smash/': 'https://snowman-smash.poki-e4729b17.workers.dev/'
  };

  const DEFAULT_PROJECTS = [
    {
      id: 'proj-daily-showcase',
      title: '每日成果展厅',
      url: 'https://daily-showcase-2026-12.poki-e4729b17.workers.dev/',
      description: '每日具体成果与在途主线实录工作台，09:00—24:00 每小时自动同步最新交付。',
      category: '成果展示',
      env: 'online',
      size: 'wide',
      accent: '#0284c7',
      icon: 'calendar',
      tags: ['每日交付', '每小时同步', 'Cloudflare']
    },
    {
      id: 'proj-showcase-4d',
      title: '四日成果展厅',
      url: 'https://showcase-4d-2026-12.poki-e4729b17.workers.dev/',
      description: '每 4 天自动更新的真作品展厅，默认展示近 4 天冲刺交付，支持页内一键切换全量累计。',
      category: '成果展示',
      env: 'online',
      size: 'normal',
      accent: '#ea580c',
      icon: 'layers',
      tags: ['每4天更新', '近4天/全量', 'Cloudflare']
    },
    {
      id: 'proj-info-feeds',
      title: 'Information Feeds',
      url: 'https://info-feeds.poki-e4729b17.workers.dev/',
      description: '每日高质量信息源系统，聚焦关键信号提炼、行业动态追踪与业务讨论台。',
      category: '信息与洞察',
      env: 'online',
      size: 'wide',
      accent: '#ea580c',
      icon: 'rss',
      tags: ['信息流', '每日信号', 'Cloudflare']
    },
    {
      id: 'proj-bigmoney-local',
      title: '大富翁 · 本地工作台',
      url: 'http://127.0.0.1:5001/',
      description: '行情择时、战法优选与本地数据调度终端，需先在本机启动 5001 端口服务。',
      category: '投资与量化',
      env: 'local',
      size: 'normal',
      accent: '#059669',
      icon: 'chart',
      tags: ['行情择时', '战法优选', '本机 5001']
    },
    {
      id: 'proj-etf-tracker',
      title: '汪汪队 ETF 跟踪器',
      url: 'https://etf-turnover-tracker.poki-e4729b17.workers.dev/',
      description: '直连上交所/深交所官方每日份额 — 宽基 ETF 成交额与资金异动自动追踪看板。',
      category: '投资与量化',
      env: 'online',
      size: 'normal',
      accent: '#d97706',
      icon: 'radar',
      tags: ['ETF', '资金追踪']
    },
    {
      id: 'proj-safezone-studio',
      title: 'SafeZone Studio',
      url: 'https://safezone-studio.poki-e4729b17.workers.dev/',
      description: '9:16 竖屏安全区实时检测工具，覆盖 TikTok、TikTok Shop、Reels 与 Shorts UI 叠层。',
      category: '效率工具',
      env: 'online',
      size: 'normal',
      accent: '#e11d48',
      icon: 'smartphone',
      tags: ['9:16 安全区', 'TikTok', '纯本地处理']
    },
    {
      id: 'proj-script-studio',
      title: '脚本创作工作室',
      url: 'http://127.0.0.1:5088/',
      description: 'Skill 节点蓝图与抖音脚本创作本地工作台，需先在本机启动 5088 端口服务。',
      category: 'AI 创作',
      env: 'local',
      size: 'normal',
      accent: '#475569',
      icon: 'pen',
      tags: ['脚本工作台', '蓝图编排', '本机 5088']
    },
    {
      id: 'proj-aigc-film',
      title: 'AIGC Film Studio',
      url: 'https://aigc-film-studio.poki-e4729b17.workers.dev/',
      description: '以工程契约驱动的端到端 AI 影视制片流水线，串联脚本、分镜与成片生产。',
      category: 'AI 创作',
      env: 'online',
      size: 'normal',
      accent: '#9333ea',
      icon: 'film',
      tags: ['AI 影视', '流水线']
    },
    {
      id: 'proj-weekly-showcase',
      title: '一周成果展厅',
      url: 'https://weekly-showcase-2026-12.poki-e4729b17.workers.dev/',
      description: '12.04—12.11 阶段性复盘展厅，记录从「用 AI 干活」到「替团队造系统」的实践。',
      category: '成果展示',
      env: 'online',
      size: 'normal',
      accent: '#4f46e5',
      icon: 'sparkles',
      tags: ['成果复盘', 'AI 系统']
    }
  ];

  // State
  let projects = loadProjects();
  let activeCategory = '全部';
  let searchQuery = '';
  let selectedAccent = ACCENT_PRESETS[2].hex;
  let selectedIcon = 'globe';
  let draggedId = null;

  // DOM Elements
  const dom = {
    bentoGrid: document.getElementById('bentoGrid'),
    categoryPills: document.getElementById('categoryPills'),
    statsBadge: document.getElementById('statsBadge'),
    dragHint: document.getElementById('dragHint'),
    searchInput: document.getElementById('searchInput'),
    emptyState: document.getElementById('emptyState'),
    emptyTitle: document.getElementById('emptyTitle'),
    emptyDesc: document.getElementById('emptyDesc'),
    clearFilterBtn: document.getElementById('clearFilterBtn'),
    emptyAddBtn: document.getElementById('emptyAddBtn'),
    addCardBtn: document.getElementById('addCardBtn'),
    dataModalBtn: document.getElementById('dataModalBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),

    // Card modal
    cardModalBackdrop: document.getElementById('cardModalBackdrop'),
    cardModalTitle: document.getElementById('cardModalTitle'),
    closeCardModalBtn: document.getElementById('closeCardModalBtn'),
    cancelCardModalBtn: document.getElementById('cancelCardModalBtn'),
    deleteInModalBtn: document.getElementById('deleteInModalBtn'),
    cardForm: document.getElementById('cardForm'),
    fieldId: document.getElementById('fieldId'),
    fieldTitle: document.getElementById('fieldTitle'),
    fieldCategory: document.getElementById('fieldCategory'),
    categorySuggestions: document.getElementById('categorySuggestions'),
    fieldUrl: document.getElementById('fieldUrl'),
    fieldDesc: document.getElementById('fieldDesc'),
    fieldEnv: document.getElementById('fieldEnv'),
    fieldSize: document.getElementById('fieldSize'),
    fieldTags: document.getElementById('fieldTags'),
    accentPicker: document.getElementById('accentPicker'),
    iconPicker: document.getElementById('iconPicker'),

    // Data modal
    dataModalBackdrop: document.getElementById('dataModalBackdrop'),
    closeDataModalBtn: document.getElementById('closeDataModalBtn'),
    exportJsonBtn: document.getElementById('exportJsonBtn'),
    copyJsonBtn: document.getElementById('copyJsonBtn'),
    triggerImportBtn: document.getElementById('triggerImportBtn'),
    importFileInput: document.getElementById('importFileInput'),
    resetDefaultBtn: document.getElementById('resetDefaultBtn'),

    toastHost: document.getElementById('toastHost')
  };

  // Utilities
  function cloneDefaults() {
    return DEFAULT_PROJECTS.map((item) => ({ ...item, tags: [...item.tags] }));
  }

  function isSafeHttpUrl(rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function isLocalUrl(rawUrl) {
    try {
      const { hostname } = new URL(rawUrl);
      return (
        hostname === 'localhost' ||
        hostname === '127.0.0.1' ||
        hostname === '0.0.0.0' ||
        hostname.startsWith('192.168.') ||
        hostname.startsWith('10.')
      );
    } catch {
      return false;
    }
  }

  function formatDisplayUrl(rawUrl) {
    try {
      const u = new URL(rawUrl);
      const path = u.pathname === '/' ? '' : u.pathname.replace(/\/$/, '');
      return `${u.host}${path}`;
    } catch {
      return rawUrl;
    }
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#4f46e5').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(79, 70, 229, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  const FORBIDDEN_IDS = new Set(['__proto__', 'constructor', 'prototype']);
  const MAX_IMPORT_BYTES = 2 * 1024 * 1024;

  function generateProjectId() {
    return `proj-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function sanitizeProjectId(rawId) {
    const cleaned = String(rawId || '').trim().slice(0, 64);
    if (!cleaned || FORBIDDEN_IDS.has(cleaned)) {
      return generateProjectId();
    }
    return cleaned;
  }

  function ensureUniqueIds(list, reservedIds = new Set()) {
    const seen = new Set(reservedIds);
    return list.map((item) => {
      let nextId = sanitizeProjectId(item.id);
      while (seen.has(nextId) || FORBIDDEN_IDS.has(nextId)) {
        nextId = generateProjectId();
      }
      seen.add(nextId);
      return nextId === item.id ? item : { ...item, id: nextId };
    });
  }

  function sanitizeProject(raw, index = 0) {
    if (!raw || typeof raw !== 'object') return null;
    const title = String(raw.title || '').trim();
    const url = String(raw.url || '').trim();
    if (!title || !isSafeHttpUrl(url)) return null;

    const validEnv = ['online', 'local', 'tool'].includes(raw.env)
      ? raw.env
      : isLocalUrl(url)
        ? 'local'
        : 'online';

    const validSize = raw.size === 'wide' ? 'wide' : 'normal';
    const validAccent = /^#[0-9a-fA-F]{6}$/.test(raw.accent || '')
      ? raw.accent
      : ACCENT_PRESETS[index % ACCENT_PRESETS.length].hex;
    const validIcon = ICONS[raw.icon] ? raw.icon : 'globe';

    const tags = Array.isArray(raw.tags)
      ? raw.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 4)
      : [];

    return {
      id: sanitizeProjectId(raw.id),
      title: title.slice(0, 48),
      url,
      description: String(raw.description || '').trim().slice(0, 140),
      category: String(raw.category || '未分类').trim().slice(0, 20) || '未分类',
      env: validEnv,
      size: validSize,
      accent: validAccent,
      icon: validIcon,
      tags
    };
  }

  function getSyncedDefaultIds() {
    try {
      const raw = localStorage.getItem(SYNCED_DEFAULTS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function markAllDefaultsSynced() {
    try {
      const ids = DEFAULT_PROJECTS.map((item) => item.id);
      localStorage.setItem(SYNCED_DEFAULTS_KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  }

  function loadProjects() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        markAllDefaultsSynced();
        return cloneDefaults();
      }
      const parsed = JSON.parse(saved);
      const list = Array.isArray(parsed) ? parsed : parsed?.items;
      if (!Array.isArray(list)) {
        markAllDefaultsSynced();
        return cloneDefaults();
      }
      let migrated = false;
      const rawCleaned = list.map(sanitizeProject).filter(Boolean).map((item) => {
        const normalized = item.url.endsWith('/') ? item.url : `${item.url}/`;
        const nextUrl = LEGACY_URL_MIGRATIONS[normalized];
        if (nextUrl) {
          migrated = true;
          const nextTags = item.tags.map((t) => (t === 'GitHub Pages' ? 'Cloudflare' : t));
          return { ...item, url: nextUrl, tags: nextTags };
        }
        return item;
      });
      const cleaned = ensureUniqueIds(rawCleaned);
      if (cleaned.some((item, idx) => item.id !== rawCleaned[idx].id)) {
        migrated = true;
      }
      const syncedIds = getSyncedDefaultIds();
      const existingIds = new Set(cleaned.map((p) => p.id));
      const existingUrls = new Set(cleaned.map((p) => p.url));

      // Auto-merge newly added built-in defaults without resurrecting cards the user explicitly deleted
      const unseenDefaults = DEFAULT_PROJECTS.filter(
        (d) => !syncedIds.has(d.id) && !existingIds.has(d.id) && !existingUrls.has(d.url)
      ).map((d) => ({ ...d, tags: [...d.tags] }));

      if (unseenDefaults.length > 0 || migrated) {
        const merged = unseenDefaults.length > 0 ? ensureUniqueIds([...unseenDefaults, ...cleaned]) : cleaned;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // ignore
        }
        markAllDefaultsSynced();
        return merged;
      }

      markAllDefaultsSynced();
      return cleaned;
    } catch {
      return cloneDefaults();
    }
  }

  function saveProjects() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      showToast('本地存储空间不足，保存失败');
    }
  }

  function showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    dom.toastHost.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.2s, transform 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  function envLabel(item) {
    if (item.env === 'local') {
      try {
        const u = new URL(item.url);
        return u.port ? `本机 · ${u.port}` : '本机服务';
      } catch {
        return '本机服务';
      }
    }
    if (item.env === 'tool') return '工具 / 文档';
    try {
      const host = new URL(item.url).hostname;
      if (host.endsWith('workers.dev') || host.endsWith('pages.dev')) return 'Cloudflare';
      if (host.endsWith('github.io')) return 'GitHub Pages';
      if (host.includes('github.com')) return 'GitHub';
    } catch {
      // ignore
    }
    return '线上站点';
  }

  // Rendering
  function getCategories() {
    const counts = new Map();
    projects.forEach((p) => {
      const cat = p.category || '未分类';
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });
    return counts;
  }

  function getFilteredProjects() {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((item) => {
      const catMatch = activeCategory === '全部' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.description,
        item.url,
        item.category,
        ...(item.tags || [])
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function canDragReorder() {
    return activeCategory === '全部' && searchQuery.trim() === '' && projects.length > 1;
  }

  function renderStats() {
    const total = projects.length;
    const onlineCount = projects.filter((p) => p.env === 'online').length;
    const localCount = projects.filter((p) => p.env === 'local').length;
    const parts = [`${total} 个入口`];
    if (onlineCount > 0 || localCount > 0) {
      const sub = [];
      if (onlineCount > 0) sub.push(`${onlineCount} 线上`);
      if (localCount > 0) sub.push(`${localCount} 本机`);
      parts.push(sub.join(' / '));
    }
    dom.statsBadge.textContent = parts.join(' · ');
  }

  function renderCategories() {
    const counts = getCategories();
    if (activeCategory !== '全部' && !counts.has(activeCategory)) {
      activeCategory = '全部';
    }

    dom.categoryPills.innerHTML = '';

    const allEntries = [['全部', projects.length], ...Array.from(counts.entries())];
    allEntries.forEach(([cat, count]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${activeCategory === cat ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(activeCategory === cat));

      const labelSpan = document.createElement('span');
      labelSpan.textContent = cat;
      const countSpan = document.createElement('span');
      countSpan.className = 'pill-count';
      countSpan.textContent = String(count);

      btn.append(labelSpan, countSpan);
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderAll();
      });
      dom.categoryPills.appendChild(btn);
    });

    // Update datalist suggestions for modal
    dom.categorySuggestions.innerHTML = '';
    const presetCats = new Set(['信息与洞察', '投资与量化', 'AI 创作', '成果展示', '效率工具', ...counts.keys()]);
    presetCats.forEach((cat) => {
      const opt = document.createElement('option');
      opt.value = cat;
      dom.categorySuggestions.appendChild(opt);
    });
  }

  function createActionButton(title, svgMarkup, className, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `card-action-btn ${className || ''}`.trim();
    btn.title = title;
    btn.setAttribute('aria-label', title);
    btn.innerHTML = svgMarkup;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick(e);
    });
    return btn;
  }

  function renderGrid() {
    const filtered = getFilteredProjects();
    const draggable = canDragReorder();

    dom.dragHint.classList.toggle('disabled', !draggable);
    dom.dragHint.querySelector('span').textContent = draggable
      ? '拖动卡片可自由排序'
      : '切回「全部」且清空搜索后可拖拽排序';

    dom.bentoGrid.innerHTML = '';

    if (filtered.length === 0) {
      dom.emptyState.classList.remove('hidden');
      const hasAny = projects.length > 0;
      dom.emptyTitle.textContent = hasAny ? '没有匹配的入口' : '还没有收录任何项目';
      dom.emptyDesc.textContent = hasAny
        ? '换个关键词试试，或者清除筛选条件。'
        : '点击「新增入口」添加你的第一个网站或本机服务。';
      dom.clearFilterBtn.classList.toggle('hidden', !hasAny);
      return;
    }

    dom.emptyState.classList.add('hidden');

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = `bento-card${item.size === 'wide' ? ' size-wide' : ''}`;
      card.dataset.id = item.id;
      card.tabIndex = 0;
      card.setAttribute('role', 'link');
      card.setAttribute('aria-label', `${item.title} — ${item.url}`);
      card.style.setProperty('--card-accent', item.accent);
      card.style.setProperty('--card-accent-soft', hexToRgba(item.accent, 0.12));
      card.style.setProperty('--card-accent-glow', hexToRgba(item.accent, 0.18));

      if (draggable) {
        card.draggable = true;
        bindDragEvents(card, item.id);
      }

      // Open link on card click / Enter
      card.addEventListener('click', () => {
        window.open(item.url, '_blank', 'noopener,noreferrer');
      });
      card.addEventListener('keydown', (e) => {
        if (e.target !== card) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.open(item.url, '_blank', 'noopener,noreferrer');
        }
      });

      // Top row
      const top = document.createElement('div');
      top.className = 'card-top';

      const leftMeta = document.createElement('div');
      leftMeta.className = 'card-left-meta';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'card-icon';
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.globe;

      const badges = document.createElement('div');
      badges.className = 'card-badges';

      const envBadge = document.createElement('span');
      envBadge.className = `env-badge env-${item.env}`;
      const dot = document.createElement('span');
      dot.className = 'env-dot';
      const envText = document.createElement('span');
      envText.textContent = envLabel(item);
      envBadge.append(dot, envText);

      const catLabel = document.createElement('span');
      catLabel.className = 'category-label';
      catLabel.textContent = item.category;

      badges.append(envBadge, catLabel);
      leftMeta.append(iconWrap, badges);

      // Action buttons
      const actions = document.createElement('div');
      actions.className = 'card-actions';

      if (draggable) {
        const dragBtn = createActionButton(
          '拖动排序',
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="6" r="1.2" fill="currentColor"/><circle cx="15" cy="6" r="1.2" fill="currentColor"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="18" r="1.2" fill="currentColor"/><circle cx="15" cy="18" r="1.2" fill="currentColor"/></svg>',
          'drag-handle',
          () => {}
        );
        actions.appendChild(dragBtn);
      }

      const copyBtn = createActionButton(
        '复制链接',
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
        '',
        () => copyText(item.url, `已复制链接：${item.title}`)
      );

      const editBtn = createActionButton(
        '编辑卡片',
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
        '',
        () => openCardModal(item)
      );

      const deleteBtn = createActionButton(
        '删除卡片',
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
        'delete-btn',
        () => confirmDeleteProject(item)
      );

      actions.append(copyBtn, editBtn, deleteBtn);
      top.append(leftMeta, actions);

      // Body
      const body = document.createElement('div');
      body.className = 'card-body';

      const titleLine = document.createElement('div');
      titleLine.className = 'card-title-line';

      const title = document.createElement('h2');
      title.className = 'card-title';
      title.textContent = item.title;

      const arrow = document.createElement('span');
      arrow.className = 'open-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

      titleLine.append(title, arrow);

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = item.description || '点击打开该入口页面';

      body.append(titleLine, desc);

      // Footer
      const footer = document.createElement('div');
      footer.className = 'card-footer';

      const urlEl = document.createElement('span');
      urlEl.className = 'card-url';
      urlEl.textContent = formatDisplayUrl(item.url);
      urlEl.title = item.url;

      const tagsEl = document.createElement('div');
      tagsEl.className = 'card-tags';
      (item.tags || []).forEach((tag) => {
        const chip = document.createElement('span');
        chip.className = 'tag-chip';
        chip.textContent = tag;
        tagsEl.appendChild(chip);
      });

      footer.append(urlEl);
      if (item.tags && item.tags.length > 0) {
        footer.append(tagsEl);
      }

      card.append(top, body, footer);
      dom.bentoGrid.appendChild(card);
    });
  }

  function renderAll() {
    renderStats();
    renderCategories();
    renderGrid();
  }

  // Drag & Drop Reorder
  function bindDragEvents(card, id) {
    card.addEventListener('dragstart', (e) => {
      draggedId = id;
      card.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', id);
    });

    card.addEventListener('dragend', () => {
      draggedId = null;
      card.classList.remove('is-dragging');
      dom.bentoGrid.querySelectorAll('.drag-over').forEach((el) => el.classList.remove('drag-over'));
    });

    card.addEventListener('dragover', (e) => {
      if (!draggedId || draggedId === id) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      card.classList.add('drag-over');
    });

    card.addEventListener('dragleave', () => {
      card.classList.remove('drag-over');
    });

    card.addEventListener('drop', (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      if (!draggedId || draggedId === id) return;

      const fromIdx = projects.findIndex((p) => p.id === draggedId);
      const toIdx = projects.findIndex((p) => p.id === id);
      if (fromIdx === -1 || toIdx === -1) return;

      const [moved] = projects.splice(fromIdx, 1);
      projects.splice(toIdx, 0, moved);
      saveProjects();
      renderAll();
      showToast('已更新卡片排序');
    });
  }

  // Pickers inside Modal
  function renderModalPickers() {
    dom.accentPicker.innerHTML = '';
    ACCENT_PRESETS.forEach((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${selectedAccent === preset.hex ? ' selected' : ''}`;
      btn.style.background = preset.hex;
      btn.title = preset.name;
      btn.setAttribute('aria-label', preset.name);
      btn.addEventListener('click', () => {
        selectedAccent = preset.hex;
        renderModalPickers();
      });
      dom.accentPicker.appendChild(btn);
    });

    dom.iconPicker.innerHTML = '';
    Object.entries(ICONS).forEach(([key, svg]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `icon-choice${selectedIcon === key ? ' selected' : ''}`;
      btn.innerHTML = svg;
      btn.title = key;
      btn.setAttribute('aria-label', `图标 ${key}`);
      btn.addEventListener('click', () => {
        selectedIcon = key;
        renderModalPickers();
      });
      dom.iconPicker.appendChild(btn);
    });
  }

  // Modal Controls
  function openCardModal(editItem = null) {
    if (editItem) {
      dom.cardModalTitle.textContent = '编辑入口';
      dom.fieldId.value = editItem.id;
      dom.fieldTitle.value = editItem.title;
      dom.fieldCategory.value = editItem.category;
      dom.fieldUrl.value = editItem.url;
      dom.fieldDesc.value = editItem.description;
      dom.fieldEnv.value = editItem.env;
      dom.fieldSize.value = editItem.size;
      dom.fieldTags.value = (editItem.tags || []).join(' ');
      selectedAccent = editItem.accent;
      selectedIcon = editItem.icon;
      dom.deleteInModalBtn.classList.remove('hidden');
    } else {
      dom.cardModalTitle.textContent = '新增入口';
      dom.cardForm.reset();
      dom.fieldId.value = '';
      dom.fieldCategory.value = activeCategory === '全部' ? '' : activeCategory;
      dom.fieldEnv.value = 'online';
      dom.fieldSize.value = 'normal';
      selectedAccent = ACCENT_PRESETS[projects.length % ACCENT_PRESETS.length].hex;
      selectedIcon = 'globe';
      dom.deleteInModalBtn.classList.add('hidden');
    }

    renderModalPickers();
    dom.cardModalBackdrop.classList.remove('hidden');
    setTimeout(() => dom.fieldTitle.focus(), 30);
  }

  function closeCardModal() {
    dom.cardModalBackdrop.classList.add('hidden');
  }

  function openDataModal() {
    dom.dataModalBackdrop.classList.remove('hidden');
  }

  function closeDataModal() {
    dom.dataModalBackdrop.classList.add('hidden');
  }

  // CRUD
  function normalizeUserUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.|10\.)/i.test(trimmed)) {
      return `http://${trimmed}`;
    }
    return `https://${trimmed}`;
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const id = dom.fieldId.value.trim();
    const normalizedUrl = normalizeUserUrl(dom.fieldUrl.value);

    if (!isSafeHttpUrl(normalizedUrl)) {
      showToast('请输入有效的 http:// 或 https:// 链接');
      dom.fieldUrl.focus();
      return;
    }

    const tags = dom.fieldTags.value
      .split(/[\s,，]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 4);

    const payload = sanitizeProject({
      id: id || `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: dom.fieldTitle.value.trim(),
      url: normalizedUrl,
      description: dom.fieldDesc.value.trim(),
      category: dom.fieldCategory.value.trim() || '未分类',
      env: dom.fieldEnv.value,
      size: dom.fieldSize.value,
      accent: selectedAccent,
      icon: selectedIcon,
      tags
    });

    if (!payload) {
      showToast('请检查名称和链接是否填写完整');
      return;
    }

    if (id) {
      const idx = projects.findIndex((p) => p.id === id);
      if (idx !== -1) {
        projects[idx] = payload;
        showToast(`已更新「${payload.title}」`);
      }
    } else {
      projects.push(payload);
      showToast(`已添加「${payload.title}」`);
    }

    saveProjects();
    closeCardModal();
    renderAll();
  }

  function confirmDeleteProject(item) {
    if (!window.confirm(`确定要删除「${item.title}」这张卡片吗？`)) return;
    projects = projects.filter((p) => p.id !== item.id);
    saveProjects();
    closeCardModal();
    renderAll();
    showToast(`已删除「${item.title}」`);
  }

  // Clipboard
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg);
    }
  }

  // Export & Import JSON
  function buildExportObject() {
    return {
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      items: projects
    };
  }

  function exportJsonFile() {
    const json = JSON.stringify(buildExportObject(), null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `project-hub-backup-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('已下载 JSON 备份文件');
  }

  function handleImportFile(file) {
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      showToast('导入文件过大（上限 2 MB）');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const rawList = Array.isArray(parsed) ? parsed : parsed?.items;
        if (!Array.isArray(rawList)) {
          showToast('JSON 格式不正确：缺少 items 数组');
          return;
        }
        const cleaned = rawList.map(sanitizeProject).filter(Boolean);
        if (cleaned.length === 0) {
          showToast('文件中没有可导入的有效项目');
          return;
        }

        const mode = document.querySelector('input[name="importMode"]:checked')?.value || 'replace';
        if (mode === 'merge') {
          const existingUrls = new Set(projects.map((p) => p.url));
          const existingIds = new Set(projects.map((p) => p.id));
          const toAdd = ensureUniqueIds(
            cleaned.filter((p) => !existingUrls.has(p.url)),
            existingIds
          );
          projects = [...projects, ...toAdd];
          showToast(`已追加合并 ${toAdd.length} 个新入口`);
        } else {
          projects = ensureUniqueIds(cleaned);
          showToast(`已导入并替换为 ${projects.length} 个入口`);
        }

        saveProjects();
        closeDataModal();
        renderAll();
      } catch {
        showToast('解析 JSON 失败，请检查文件内容');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // Theme Toggle
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
    showToast(next === 'dark' ? '已切换至深色模式' : '已切换至浅色模式');
  }

  // Event Wiring
  function bindEvents() {
    dom.addCardBtn.addEventListener('click', () => openCardModal());
    dom.emptyAddBtn.addEventListener('click', () => openCardModal());
    dom.clearFilterBtn.addEventListener('click', () => {
      activeCategory = '全部';
      searchQuery = '';
      dom.searchInput.value = '';
      renderAll();
    });

    dom.closeCardModalBtn.addEventListener('click', closeCardModal);
    dom.cancelCardModalBtn.addEventListener('click', closeCardModal);
    dom.cardModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.cardModalBackdrop) closeCardModal();
    });

    dom.deleteInModalBtn.addEventListener('click', () => {
      const id = dom.fieldId.value;
      const item = projects.find((p) => p.id === id);
      if (item) confirmDeleteProject(item);
    });

    dom.cardForm.addEventListener('submit', handleFormSubmit);

    // Auto-detect local vs online when adding a new card
    dom.fieldUrl.addEventListener('input', () => {
      if (dom.fieldId.value) return;
      const val = normalizeUserUrl(dom.fieldUrl.value);
      if (!val) return;
      if (isLocalUrl(val)) {
        dom.fieldEnv.value = 'local';
      } else if (isSafeHttpUrl(val)) {
        dom.fieldEnv.value = 'online';
      }
    });

    // Data modal
    dom.dataModalBtn.addEventListener('click', openDataModal);
    dom.closeDataModalBtn.addEventListener('click', closeDataModal);
    dom.dataModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.dataModalBackdrop) closeDataModal();
    });

    dom.exportJsonBtn.addEventListener('click', exportJsonFile);
    dom.copyJsonBtn.addEventListener('click', () => {
      copyText(JSON.stringify(buildExportObject(), null, 2), '已复制完整 JSON 配置');
    });

    dom.triggerImportBtn.addEventListener('click', () => {
      dom.importFileInput.value = '';
      dom.importFileInput.click();
    });
    dom.importFileInput.addEventListener('change', (e) => {
      handleImportFile(e.target.files?.[0]);
    });

    dom.resetDefaultBtn.addEventListener('click', () => {
      const count = DEFAULT_PROJECTS.length;
      if (!window.confirm(`确定恢复为默认的 ${count} 个项目入口吗？当前未导出的修改将会被覆盖。`)) return;
      projects = cloneDefaults();
      markAllDefaultsSynced();
      saveProjects();
      closeDataModal();
      renderAll();
      showToast(`已恢复默认 ${count} 个项目入口`);
    });

    // Search
    dom.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });

    // Theme
    dom.themeToggleBtn.addEventListener('click', toggleTheme);

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const inInput =
        document.activeElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

      if (e.key === 'Escape') {
        if (!dom.cardModalBackdrop.classList.contains('hidden')) {
          closeCardModal();
          return;
        }
        if (!dom.dataModalBackdrop.classList.contains('hidden')) {
          closeDataModal();
          return;
        }
        if (document.activeElement === dom.searchInput) {
          dom.searchInput.blur();
          if (searchQuery) {
            searchQuery = '';
            dom.searchInput.value = '';
            renderGrid();
          }
        }
        return;
      }

      if (inInput) return;

      if (e.key === '/') {
        e.preventDefault();
        dom.searchInput.focus();
      } else if (e.key === 'n' || e.key === 'N') {
        if (
          dom.cardModalBackdrop.classList.contains('hidden') &&
          dom.dataModalBackdrop.classList.contains('hidden')
        ) {
          e.preventDefault();
          openCardModal();
        }
      }
    });
  }

  // Init
  bindEvents();
  renderAll();
})();
