// Shared helpers for all STEM demos (classic script, works offline on file:// and PWA)
(function (global) {
  'use strict';

  const THEME_KEY = 'fizika_theme_mode';
  const FONT_KEY = 'fizika_large_text';
  const mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const reducedMq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let themeMode = 'auto';
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 1) => Number(n).toFixed(d).replace('.', ',');
  const isHome = () => document.body && document.body.classList.contains('home');
  const isDarkTheme = () => document.documentElement.dataset.theme === 'dark';
  const isLargeText = () => document.documentElement.dataset.largeText === '1';

  // --- Theme (Auto / Light / Dark) ---
  function syncThemeBtn(btn) {
    if (!btn) return;
    if (themeMode === 'auto') {
      btn.textContent = '◐ Auto';
      btn.title = 'Téma: Automatikus (eszköz szerint) – kattints a váltáshoz';
    } else if (themeMode === 'light') {
      btn.textContent = '☀';
      btn.title = 'Téma: Világos (rögzített) – kattints a váltáshoz';
    } else {
      btn.textContent = '☾';
      btn.title = 'Téma: Sötét (rögzített) – kattints a váltáshoz';
    }
  }

  function applyTheme(mode, persist = true) {
    themeMode = (mode === 'light' || mode === 'dark') ? mode : 'auto';
    const effective = themeMode === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : themeMode;
    document.documentElement.dataset.theme = effective;
    document.documentElement.dataset.themeMode = themeMode;
    if (persist) {
      try {
        localStorage.removeItem('fizika_theme');
        if (themeMode === 'auto') localStorage.removeItem(THEME_KEY);
        else localStorage.setItem(THEME_KEY, themeMode);
      } catch (_) { }
    }
    syncThemeBtn($('themeBtn'));
    if (typeof window.dispatchEvent === 'function' && typeof Event === 'function') {
      window.dispatchEvent(new Event('resize'));
    }
  }

  function initTheme() {
    let saved = 'auto';
    try {
      localStorage.removeItem('fizika_theme');
      saved = localStorage.getItem(THEME_KEY) || 'auto';
    } catch (_) { }
    applyTheme(saved, false);
    if (mq) {
      const onChange = () => { if (themeMode === 'auto') applyTheme('auto', false); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
    try {
      if (localStorage.getItem(FONT_KEY) === '1') document.documentElement.dataset.largeText = '1';
    } catch (_) { }
  }
  initTheme();

  function toggleTheme() {
    const osDark = !!(mq && mq.matches);
    const opposite = osDark ? 'light' : 'dark';
    const pinnedSame = osDark ? 'dark' : 'light';
    const next = themeMode === 'auto' ? opposite : (themeMode === opposite ? pinnedSame : 'auto');
    applyTheme(next, true);
  }

  function toggleLargeText() {
    const next = isLargeText() ? '0' : '1';
    document.documentElement.dataset.largeText = next;
    try { localStorage.setItem(FONT_KEY, next); } catch (_) { }
    const btn = $('fontBtn');
    if (btn) btn.classList.toggle('active', next === '1');
    window.dispatchEvent(new Event('resize'));
  }

  function togglePresenter() {
    const on = document.body.classList.toggle('presenter');
    const btn = $('presenterBtn');
    if (btn) btn.classList.toggle('active', on);
    window.dispatchEvent(new Event('resize'));
  }

  // --- Native dark-mode canvas neutral color remapping (preserves spectral & Okabe-Ito hues) ---
  const DARK_INK_MAP = {
    '#000': '#f4f4f5', '#000000': '#f4f4f5', '#111': '#f4f4f5', '#111111': '#f4f4f5',
    '#0f172a': '#f4f4f5', '#1e293b': '#e4e4e7', '#222': '#e4e4e7', '#222222': '#e4e4e7',
    '#334155': '#d4d4d8', '#333': '#d4d4d8', '#333333': '#d4d4d8',
    '#475569': '#a1a1aa', '#525252': '#a1a1aa', '#64748b': '#a1a1aa', '#737373': '#a1a1aa',
    '#94a3b8': '#71717a', '#a3a3a3': '#71717a',
    '#cbd5e1': '#3f3f46', '#d4d4d4': '#3f3f46', '#e2e8f0': '#27272a', '#e5e5e5': '#27272a',
    '#f1f5f9': '#1f232b', '#f5f5f5': '#1f1f23', '#f8fafc': '#18181b', '#fafafa': '#18181b'
  };

  function remapColor(val, isStroke) {
    if (typeof val !== 'string' || !isDarkTheme()) return val;
    const key = val.trim().toLowerCase();
    if (key === '#fff' || key === '#ffffff' || key === 'white') return isStroke ? '#141417' : val;
    if (DARK_INK_MAP[key]) return DARK_INK_MAP[key];
    const m = key.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/);
    if (m) {
      const r = +m[1], g = +m[2], b = +m[3], a = m[4] !== undefined ? m[4] : null;
      const spread = Math.max(r, g, b) - Math.min(r, g, b);
      // Only remap low-saturation neutrals/pastels; keep vivid spectral/Okabe-Ito RGB untouched
      if (spread < 32 && r < 60 && g < 60 && b < 60) {
        return a === null ? '#f4f4f5' : `rgba(244,244,245,${a})`;
      }
      if (spread < 45 && r > 215 && g > 215 && b > 215) {
        return a === null ? '#1b222c' : `rgba(27,34,44,${a})`;
      }
      if (spread < 30 && r >= 80 && r <= 145) {
        return a === null ? '#a1a1aa' : `rgba(161,161,170,${a})`;
      }
    }
    return val;
  }

  function scaleFont(fontStr) {
    if (typeof fontStr !== 'string' || !isLargeText()) return fontStr;
    return fontStr.replace(/(\d+(?:\.\d+)?)px/i, (_, px) => `${Math.min(28, Math.round(parseFloat(px) * 1.28))}px`);
  }

  function installCtxHooks(ctx, keepDark) {
    if (ctx._fizHooked) return;
    ctx._fizHooked = true;
    const proto = Object.getPrototypeOf(ctx);
    const fillDesc = Object.getOwnPropertyDescriptor(proto, 'fillStyle');
    const strokeDesc = Object.getOwnPropertyDescriptor(proto, 'strokeStyle');
    const fontDesc = Object.getOwnPropertyDescriptor(proto, 'font');
    if (fillDesc && strokeDesc && fontDesc) {
      Object.defineProperty(ctx, 'fillStyle', {
        configurable: true,
        get() { return fillDesc.get.call(this); },
        set(v) { fillDesc.set.call(this, keepDark ? v : remapColor(v, false)); }
      });
      Object.defineProperty(ctx, 'strokeStyle', {
        configurable: true,
        get() { return strokeDesc.get.call(this); },
        set(v) { strokeDesc.set.call(this, keepDark ? v : remapColor(v, true)); }
      });
      Object.defineProperty(ctx, 'font', {
        configurable: true,
        get() { return fontDesc.get.call(this); },
        set(v) { fontDesc.set.call(this, scaleFont(v)); }
      });
    }
  }

  // --- Slider helpers ---
  function updateSliderFill(el) {
    const min = parseFloat(el.min) || 0;
    const max = parseFloat(el.max) || 100;
    const val = parseFloat(el.value);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    el.style.setProperty('--pct', `${Math.max(0, Math.min(100, pct))}%`);
  }

  function enhanceSliders() {
    document.querySelectorAll('.control').forEach((ctrl) => {
      const range = ctrl.querySelector('input[type="range"]');
      if (!range) return;
      updateSliderFill(range);
      range.addEventListener('input', () => updateSliderFill(range));

      const valEl = ctrl.querySelector('.val');
      if (!valEl || valEl.dataset.editable) return;
      valEl.dataset.editable = '1';
      valEl.title = 'Kattints a kézi értékadáshoz';

      valEl.addEventListener('click', () => {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.inputMode = 'decimal';
        inp.className = 'val-edit';
        inp.value = String(range.value).replace('.', ',');
        valEl.style.display = 'none';
        valEl.parentNode.insertBefore(inp, valEl.nextSibling);
        inp.focus();
        inp.select();

        let done = false;
        const finish = (apply) => {
          if (done) return;
          done = true;
          if (apply) {
            const num = parseFloat(inp.value.replace(',', '.').replace(/[^0-9eE.+-]/g, ''));
            if (Number.isFinite(num)) {
              const min = parseFloat(range.min);
              const max = parseFloat(range.max);
              const clamped = Math.max(Number.isFinite(min) ? min : num, Math.min(Number.isFinite(max) ? max : num, num));
              range.value = clamped;
              updateSliderFill(range);
              range.dispatchEvent(new Event('input', { bubbles: true }));
            }
          }
          inp.remove();
          valEl.style.display = '';
        };
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); finish(true); }
          else if (e.key === 'Escape') { e.preventDefault(); finish(false); }
        });
        inp.addEventListener('blur', () => finish(true));
      });
    });

    document.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        requestAnimationFrame(() => document.querySelectorAll('input[type="range"]').forEach(updateSliderFill));
      });
    });
  }

  // --- URL state sharing & offline QR modal ---
  function getDemoFileName() {
    const seg = (location.pathname || '').split('/').pop() || '';
    return seg.endsWith('.html') ? seg : '';
  }

  function serializeState() {
    const params = new URLSearchParams();
    const act = [];
    document.querySelectorAll('header .toolbar button.active[id], aside .row button.active[id]').forEach((b) => act.push(b.id));
    if (act.length) params.set('act', act.join(','));
    document.querySelectorAll('aside input[id], aside select[id]').forEach((el) => {
      if (el.type === 'range' || el.type === 'text' || el.type === 'number' || el.tagName === 'SELECT') {
        const def = el.defaultValue !== undefined ? String(el.defaultValue) : '';
        if (String(el.value) !== def) params.set(el.id, el.value);
      } else if (el.type === 'checkbox') {
        if (el.checked !== el.defaultChecked) params.set(el.id, el.checked ? '1' : '0');
      }
    });
    return params;
  }

  function applyPresetObj(preset) {
    if (!preset) return;
    if (Array.isArray(preset.act)) {
      preset.act.forEach((id) => {
        const b = $(id);
        if (b) b.click();
      });
    }
    if (preset.set && typeof preset.set === 'object') {
      Object.entries(preset.set).forEach(([id, val]) => {
        const el = $(id);
        if (!el) return;
        if (el.type === 'checkbox') {
          el.checked = val === true || val === '1' || val === 1;
          el.dispatchEvent(new Event('change', { bubbles: true }));
        } else {
          el.value = String(val);
          if (el.type === 'range') updateSliderFill(el);
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }
  }

  function restoreUrlState() {
    const sp = new URLSearchParams(location.search || '');
    if (![...sp.keys()].length) return;
    const act = sp.get('act');
    if (act) {
      act.split(',').forEach((id) => { const b = $(id.trim()); if (b) b.click(); });
    }
    sp.forEach((val, key) => {
      if (key === 'act') return;
      const el = $(key);
      if (!el) return;
      if (el.type === 'checkbox') {
        el.checked = val === '1' || val === 'true';
        el.dispatchEvent(new Event('change', { bubbles: true }));
      } else if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
        el.value = val;
        if (el.type === 'range') updateSliderFill(el);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

  let urlTimer = 0;
  function scheduleUrlSync() {
    if (isHome()) return;
    clearTimeout(urlTimer);
    urlTimer = setTimeout(() => {
      try {
        const q = serializeState().toString();
        const next = q ? `${location.pathname}?${q}` : location.pathname;
        if (location.protocol !== 'file:') history.replaceState(null, '', next);
      } catch (_) { }
    }, 350);
  }

  function buildShareUrl() {
    const q = serializeState().toString();
    const fname = getDemoFileName();
    if (location.protocol === 'file:' && fname) {
      return `https://fizikaszertar.hu/demos/${fname}${q ? `?${q}` : ''}`;
    }
    return `${location.origin}${location.pathname}${q ? `?${q}` : ''}`;
  }

  function openShareModal() {
    const prev = document.querySelector('.share-modal');
    if (prev) prev.remove();
    const url = buildShareUrl();
    const modal = document.createElement('div');
    modal.className = 'share-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Állapot megosztása és QR-kód');
    const qrHtml = global.FizQR ? global.FizQR.toSVG(url, 180) : '<p>QR-kód generálása nem elérhető.</p>';
    modal.innerHTML = `
      <div class="share-card">
        <h2>Állapot megosztása</h2>
        <p style="margin:0;color:var(--muted);font-size:0.86rem;">A link megőrzi az aktuális csúszkaértékeket és módot (Classroom / Kréta / kivetítő QR).</p>
        <div class="share-url-row">
          <input type="text" readonly value="${url.replace(/"/g, '&quot;')}" aria-label="Megosztható link">
          <button type="button" class="primary" id="copyShareBtn">Másolás</button>
        </div>
        <div class="share-qr">${qrHtml}</div>
        <button type="button" id="closeShareBtn">Bezárás</button>
      </div>`;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    modal.querySelector('#closeShareBtn').addEventListener('click', close);
    modal.querySelector('#copyShareBtn').addEventListener('click', (e) => {
      const inp = modal.querySelector('input');
      inp.select();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(() => { try { document.execCommand('copy'); } catch (_) { } });
      } else {
        try { document.execCommand('copy'); } catch (_) { }
      }
      e.currentTarget.textContent = 'Másolva ✓';
    });
    modal.querySelector('#copyShareBtn').focus();
  }

  // --- Guided Beginner Mode ---
  function initGuidedMode() {
    const aside = document.querySelector('aside');
    if (!aside) return;
    const ctrls = [...aside.querySelectorAll('.control')];
    if (ctrls.length < 3) return;
    const stats = [...document.querySelectorAll('.readouts .stat')];
    const toggles = aside.querySelector('.part-toggles');
    let guided = false;
    let shown = 2;

    const bar = document.createElement('div');
    bar.className = 'guided-bar';
    const gBtn = document.createElement('button');
    gBtn.type = 'button';
    gBtn.textContent = '🌱 Kezdő mód';
    gBtn.title = 'Lépésenként jeleníti meg a csúszkákat kezdő diákoknak';
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.style.display = 'none';
    bar.appendChild(gBtn);
    bar.appendChild(moreBtn);
    aside.insertBefore(bar, aside.firstChild);

    const sync = () => {
      gBtn.classList.toggle('active', guided);
      ctrls.forEach((c, i) => c.classList.toggle('guided-hidden', guided && i >= shown));
      stats.forEach((s, i) => s.classList.toggle('guided-hidden', guided && i >= Math.max(3, shown + 1)));
      if (toggles) toggles.classList.toggle('guided-hidden', guided && shown < ctrls.length);
      if (guided && shown < ctrls.length) {
        moreBtn.style.display = '';
        moreBtn.textContent = `+ Következő (${shown}/${ctrls.length})`;
      } else {
        moreBtn.style.display = 'none';
      }
    };
    gBtn.addEventListener('click', () => {
      guided = !guided;
      if (guided) shown = 2;
      sync();
    });
    moreBtn.addEventListener('click', () => {
      shown = Math.min(ctrls.length, shown + 1);
      sync();
    });
  }

  // --- Glossary Popovers ---
  function enhanceGlossary(glossary) {
    if (!glossary) return;
    const entries = Object.entries(glossary).sort((a, b) => b[0].length - a[0].length);
    const closePop = () => { const p = document.querySelector('.glossary-pop'); if (p) p.remove(); };
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.term-btn') && !e.target.closest('.glossary-pop')) closePop();
    });

    document.querySelectorAll('.readouts .label, .control-head label').forEach((el) => {
      if (el.dataset.gloss) return;
      const txt = el.textContent.toLowerCase();
      const match = entries.find(([term]) => txt.includes(term.toLowerCase()));
      if (!match) return;
      el.dataset.gloss = '1';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'term-btn';
      btn.textContent = '?';
      btn.setAttribute('aria-label', `Mit jelent: ${match[0]}?`);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closePop();
        const pop = document.createElement('div');
        pop.className = 'glossary-pop';
        pop.setAttribute('role', 'tooltip');
        pop.innerHTML = `<strong>${match[0]}</strong>${match[1]}`;
        document.body.appendChild(pop);
        const r = btn.getBoundingClientRect();
        pop.style.left = `${Math.max(10, Math.min(window.innerWidth - 314, r.left - 20))}px`;
        pop.style.top = `${Math.min(window.innerHeight - 130, r.bottom + 8)}px`;
      });
      el.appendChild(btn);
    });
  }

  // --- Challenge evaluation ---
  function parseReadoutNum(el) {
    if (!el) return NaN;
    const raw = (el.textContent || '').replace('−', '-').replace(',', '.');
    const m = raw.match(/-?\d+(?:\.\d+)?/);
    return m ? parseFloat(m[0]) : NaN;
  }

  function evalNumCond(val, cond) {
    if (!Number.isFinite(val)) return false;
    if (cond.eq !== undefined && Math.abs(val - cond.eq) > (cond.tol !== undefined ? cond.tol : 0.15)) return false;
    if (cond.min !== undefined && val < cond.min - 1e-6) return false;
    if (cond.max !== undefined && val > cond.max + 1e-6) return false;
    return true;
  }

  function evaluateChallenge(check) {
    if (!check) return false;
    if (check.active) {
      const btn = $(check.active);
      if (!btn || !btn.classList.contains('active')) return false;
    }
    if (check.checked) {
      for (const [id, want] of Object.entries(check.checked)) {
        const el = $(id);
        if (!el || Boolean(el.checked) !== Boolean(want)) return false;
      }
    }
    if (check.sliders) {
      for (const [id, cond] of Object.entries(check.sliders)) {
        const el = $(id);
        if (!el || !evalNumCond(parseFloat(el.value), cond)) return false;
      }
    }
    if (check.readouts) {
      for (const [id, cond] of Object.entries(check.readouts)) {
        const el = $(id);
        if (!el) return false;
        if (cond.includes !== undefined) {
          if (!(el.textContent || '').toLowerCase().includes(String(cond.includes).toLowerCase())) return false;
        }
        if (cond.eq !== undefined || cond.min !== undefined || cond.max !== undefined) {
          if (!evalNumCond(parseReadoutNum(el), cond)) return false;
        }
      }
    }
    return true;
  }

  // --- Printable A4 Worksheet ---
  function printWorksheet(demo) {
    let sheet = document.querySelector('.print-sheet');
    if (!sheet) {
      sheet = document.createElement('section');
      sheet.className = 'print-sheet';
      document.body.appendChild(sheet);
    }
    const title = (demo && demo.title) || (document.querySelector('header h1') && document.querySelector('header h1').textContent) || 'Szimuláció';
    const grade = (demo && demo.gradeLabel) || '';
    const mainCv = document.querySelector('.canvas-wrap canvas');
    let imgHtml = '';
    if (mainCv && mainCv.width > 0) {
      try { imgHtml = `<img class="print-img" src="${mainCv.toDataURL('image/png')}" alt="Szimuláció állapota">`; } catch (_) { }
    }
    const labels = [...document.querySelectorAll('.readouts .label')].slice(0, 5).map((l) => l.textContent.replace(/\?$/, '').trim());
    const tableHeaders = labels.length ? labels : ['Beállítás', 'Mért érték 1', 'Mért érték 2', 'Megfigyelés'];
    const rowsHtml = Array.from({ length: 5 }, (_, i) => `<tr><td>${i + 1}.</td>${tableHeaders.map(() => '<td></td>').join('')}</tr>`).join('');
    const tasksHtml = demo && demo.challenges
      ? demo.challenges.map((c) => `<li>☐ ${c.title}</li>`).join('')
      : '<li>☐ Állíts be három különböző paraméter-kombinációt és rögzítsd a változást!</li>';
    const predHtml = demo && demo.predict
      ? `<div class="print-section"><h2>Jóslás (mielőtt elindítod!)</h2><p>${demo.predict.q}</p><div class="print-lines"><div></div><div></div></div></div>`
      : '';
    const realHtml = demo && demo.realLife
      ? `<div class="print-section"><h2>Hol találkozol vele?</h2><p>${demo.realLife}</p></div>`
      : '';

    sheet.innerHTML = `
      <div class="print-head">
        <div>
          <h1>${title}</h1>
          <div class="print-meta">fizikaszertar.hu · Munkalap ${grade ? `· ${grade}` : ''}</div>
        </div>
        <div class="print-meta">Dátum: __________________</div>
      </div>
      <div class="print-student"><span>Név:</span><span>Osztály:</span></div>
      ${imgHtml}
      ${predHtml}
      <div class="print-section">
        <h2>Feladatok</h2>
        <ul style="list-style:none;padding:0;margin:4pt 0;">${tasksHtml}</ul>
      </div>
      <div class="print-section">
        <h2>Mérési táblázat</h2>
        <table class="print-table">
          <thead><tr><th>#</th>${tableHeaders.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      ${realHtml}
      <div class="print-section">
        <h2>Összegzés / saját megjegyzés</h2>
        <div class="print-lines"><div></div><div></div><div></div></div>
      </div>`;
    window.print();
  }

  let currentDemoMeta = null;
  function initPedagogy(demo) {
    if (!demo || document.querySelector('.ped-bar')) return;
    currentDemoMeta = demo;
    const stage = document.querySelector('.stage');
    if (!stage) return;

    const bar = document.createElement('div');
    bar.className = 'ped-bar';
    const panel = document.createElement('div');
    panel.className = 'ped-panel';
    panel.hidden = true;

    const btnPred = document.createElement('button');
    btnPred.type = 'button';
    btnPred.textContent = '🔮 Jóslás';
    const btnTask = document.createElement('button');
    btnTask.type = 'button';
    btnTask.textContent = '🎯 Feladatok (0/3)';
    const btnReal = document.createElement('button');
    btnReal.type = 'button';
    btnReal.textContent = '🌍 Valóság és tévhit';
    const btnTeach = document.createElement('button');
    btnTeach.type = 'button';
    btnTeach.textContent = '👩‍🏫 Tanári / Munkalap';

    bar.append(btnPred, btnTask, btnReal, btnTeach);
    stage.append(bar, panel);

    let activeTab = '';
    const doneSet = new Set();
    let predAnswered = false;

    const setMask = (on) => document.body.classList.toggle('predict-mask', !!on);

    const refreshChallenges = () => {
      if (!demo.challenges) return;
      demo.challenges.forEach((ch, idx) => {
        if (evaluateChallenge(ch.check)) doneSet.add(idx);
      });
      btnTask.textContent = `🎯 Feladatok (${doneSet.size}/${demo.challenges.length})`;
      if (activeTab === 'task') {
        panel.querySelectorAll('.challenge-item').forEach((li, idx) => {
          const ok = doneSet.has(idx);
          li.classList.toggle('done', ok);
          const b = li.querySelector('.challenge-badge');
          if (b) b.textContent = ok ? '✓ Kész!' : '○ Várom';
        });
      }
    };

    const renderTab = (tab) => {
      if (activeTab === tab) {
        activeTab = '';
        panel.hidden = true;
        setMask(false);
        [btnPred, btnTask, btnReal, btnTeach].forEach((b) => b.classList.remove('active'));
        return;
      }
      activeTab = tab;
      panel.hidden = false;
      btnPred.classList.toggle('active', tab === 'pred');
      btnTask.classList.toggle('active', tab === 'task');
      btnReal.classList.toggle('active', tab === 'real');
      btnTeach.classList.toggle('active', tab === 'teach');
      setMask(tab === 'pred' && !predAnswered);

      if (tab === 'pred' && demo.predict) {
        const pr = demo.predict;
        panel.innerHTML = `
          <h3>🔮 Jóslás → kísérlet → magyarázat</h3>
          <p>${pr.q}</p>
          <div class="ped-options">${pr.options.map((o, i) => `<button type="button" class="ped-opt" data-i="${i}">${o}</button>`).join('')}</div>
          <div id="pedFeedback"></div>`;
        panel.querySelectorAll('.ped-opt').forEach((ob) => {
          ob.addEventListener('click', () => {
            predAnswered = true;
            setMask(false);
            const pick = Number(ob.dataset.i);
            panel.querySelectorAll('.ped-opt').forEach((x) => {
              const xi = Number(x.dataset.i);
              x.classList.toggle('ok', xi === pr.answer);
              x.classList.toggle('bad', xi === pick && xi !== pr.answer);
            });
            if (pr.setup) applyPresetObj(pr.setup);
            panel.querySelector('#pedFeedback').innerHTML = `
              <div class="ped-explain"><strong>${pick === pr.answer ? '✓ Jó tipp!' : '✗ Jó kísérlet!'}</strong> ${pr.explain}</div>`;
          });
        });
      } else if (tab === 'task' && demo.challenges) {
        panel.innerHTML = `
          <h3>🎯 Feladatkártyák (élő ellenőrzéssel)</h3>
          <ul class="challenge-list">${demo.challenges.map((c, idx) => `
            <li class="challenge-item ${doneSet.has(idx) ? 'done' : ''}">
              <span>${c.title}</span>
              <span class="challenge-badge">${doneSet.has(idx) ? '✓ Kész!' : '○ Várom'}</span>
            </li>`).join('')}</ul>`;
      } else if (tab === 'real') {
        const m = demo.misconception;
        panel.innerHTML = `
          <div class="ped-grid">
            <div class="ped-box">
              <h3>🌍 Hol találkozol vele?</h3>
              <p style="margin:0;">${demo.realLife || ''}</p>
            </div>
            ${m ? `<div class="ped-box">
              <p><strong class="myth">Tévhit:</strong> „${m.myth}”</p>
              <p><strong class="truth">Valóság:</strong> ${m.truth}</p>
              ${m.preset ? '<button type="button" id="mythBtn" class="primary">⚡ Cáfold meg a kísérletben!</button>' : ''}
            </div>` : ''}
          </div>`;
        const mb = panel.querySelector('#mythBtn');
        if (mb && m && m.preset) mb.addEventListener('click', () => applyPresetObj(m.preset));
      } else if (tab === 'teach') {
        const t = demo.teacher || {};
        panel.innerHTML = `
          <h3>👩‍🏫 Tanári jegyzet ${demo.gradeLabel ? `(${demo.gradeLabel})` : ''}</h3>
          <p>${t.plan || ''}</p>
          ${Array.isArray(t.questions) && t.questions.length ? `<ul class="teacher-qa">${t.questions.map((q) => `<li>${q}</li>`).join('')}</ul>` : ''}
          <button type="button" id="printWsBtn" class="primary">🖨 Nyomtatható A4 munkalap (P)</button>`;
        panel.querySelector('#printWsBtn').addEventListener('click', () => printWorksheet(demo));
      }
    };

    btnPred.addEventListener('click', () => renderTab('pred'));
    btnTask.addEventListener('click', () => renderTab('task'));
    btnReal.addEventListener('click', () => renderTab('real'));
    btnTeach.addEventListener('click', () => renderTab('teach'));

    let chkTimer = 0;
    const sched = () => { clearTimeout(chkTimer); chkTimer = setTimeout(refreshChallenges, 120); };
    document.addEventListener('input', sched, true);
    document.addEventListener('change', sched, true);
    document.addEventListener('click', sched, true);
    const readouts = document.querySelector('.readouts');
    if (readouts && typeof MutationObserver !== 'undefined') {
      new MutationObserver(sched).observe(readouts, { subtree: true, characterData: true, childList: true });
    }
    refreshChallenges();
  }

  // --- Screen reader aria-live announcements for canvas ---
  function initA11yLive() {
    if (isHome()) return;
    const mainCv = document.querySelector('.canvas-wrap canvas');
    if (!mainCv) return;
    mainCv.setAttribute('role', 'img');
    const title = (document.querySelector('header h1') && document.querySelector('header h1').textContent) || 'Szimuláció';
    mainCv.setAttribute('aria-label', title);

    const live = document.createElement('div');
    live.id = 'a11yLive';
    live.className = 'sr-only';
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('aria-atomic', 'true');
    document.body.appendChild(live);

    let lastMsg = '';
    let timer = 0;
    const announce = () => {
      const stats = [...document.querySelectorAll('.readouts .stat')].slice(0, 4).map((s) => {
        const l = s.querySelector('.label');
        const v = s.querySelector('strong');
        return l && v ? `${l.textContent.replace(/\?$/, '').trim()}: ${v.textContent.trim()}` : '';
      }).filter(Boolean);
      const act = [...document.querySelectorAll('header .toolbar button.active, aside .row button.active')]
        .map((b) => b.textContent.trim()).filter((t) => t && !['A+', '◧', '📷', '🔗'].includes(t));
      const msg = `${title}${act.length ? ` (${act.join(', ')})` : ''}. ${stats.join(', ')}.`;
      mainCv.setAttribute('aria-label', msg);
      if (msg !== lastMsg) {
        lastMsg = msg;
        live.textContent = msg;
      }
    };
    const sched = () => { clearTimeout(timer); timer = setTimeout(announce, 700); };
    document.addEventListener('input', sched, true);
    document.addEventListener('change', sched, true);
    document.addEventListener('click', (e) => {
      if (e.target.closest('button, canvas')) sched();
    }, true);
    setTimeout(announce, 300);
  }

  function loadScriptOnce(src, onload) {
    if (document.querySelector(`script[src="${src}"]`)) {
      if (onload) onload();
      return;
    }
    const sc = document.createElement('script');
    sc.src = src;
    if (onload) sc.onload = onload;
    document.head.appendChild(sc);
  }

  function bootDataAndExtras() {
    if (isHome()) {
      if (global.FIZIKA_GLOSSARY) enhanceGlossary(global.FIZIKA_GLOSSARY);
      return;
    }
    const afterData = () => {
      const fname = getDemoFileName();
      if (Array.isArray(global.FIZIKA_DEMOS) && fname) {
        const match = global.FIZIKA_DEMOS.find((d) => d.file.endsWith(`/${fname}`));
        if (match) initPedagogy(match);
      }
      if (global.FIZIKA_GLOSSARY) enhanceGlossary(global.FIZIKA_GLOSSARY);
    };
    if (global.FIZIKA_DEMOS) afterData();
    else loadScriptOnce('../js/demos-data.js', afterData);
    if (!global.FizQR) loadScriptOnce('../js/qr.js');
  }

  function injectHeaderTools() {
    const prefix = isHome() ? '' : '../';
    if (!document.querySelector('link[rel~="icon"]')) {
      const icon = document.createElement('link');
      icon.rel = 'icon';
      icon.type = 'image/svg+xml';
      icon.href = `${prefix}assets/favicon.svg`;
      document.head.appendChild(icon);
    }
    if (!document.querySelector('link[rel="manifest"]')) {
      const mf = document.createElement('link');
      mf.rel = 'manifest';
      mf.href = `${prefix}manifest.json`;
      document.head.appendChild(mf);
    }
    if (location.protocol !== 'file:' && typeof navigator !== 'undefined' && navigator.serviceWorker) {
      navigator.serviceWorker.register(`${prefix}sw.js`).catch(() => { });
    }

    const existingTheme = $('themeBtn');
    if (existingTheme) {
      syncThemeBtn(existingTheme);
      existingTheme.addEventListener('click', toggleTheme);
    }

    const toolbar = document.querySelector('header .toolbar');
    if (toolbar) {
      const fsBtn = $('fsBtn');

      if (!$('shareBtn') && document.querySelector('.canvas-wrap canvas')) {
        const shBtn = document.createElement('button');
        shBtn.type = 'button';
        shBtn.id = 'shareBtn';
        shBtn.className = 'icon-btn';
        shBtn.textContent = '🔗';
        shBtn.title = 'Állapot megosztása / QR-kód';
        shBtn.addEventListener('click', openShareModal);
        toolbar.insertBefore(shBtn, fsBtn || null);
      }

      if (!$('shotBtn') && document.querySelector('.canvas-wrap canvas')) {
        const sBtn = document.createElement('button');
        sBtn.type = 'button';
        sBtn.id = 'shotBtn';
        sBtn.className = 'icon-btn';
        sBtn.textContent = '📷';
        sBtn.title = 'Képernyőkép mentése PNG-ként (S)';
        sBtn.addEventListener('click', exportPNG);
        toolbar.insertBefore(sBtn, fsBtn || null);
      }

      if (!$('fontBtn')) {
        const fBtn = document.createElement('button');
        fBtn.type = 'button';
        fBtn.id = 'fontBtn';
        fBtn.className = `icon-btn${isLargeText() ? ' active' : ''}`;
        fBtn.textContent = 'A+';
        fBtn.title = 'Nagy betű kivetítőre (be/ki)';
        fBtn.addEventListener('click', toggleLargeText);
        toolbar.insertBefore(fBtn, fsBtn || null);
      }

      if (!$('presenterBtn') && document.querySelector('aside')) {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.id = 'presenterBtn';
        pBtn.className = 'icon-btn';
        pBtn.textContent = '◧';
        pBtn.title = 'Előadói mód – oldalsáv elrejtése (H)';
        pBtn.addEventListener('click', togglePresenter);
        toolbar.insertBefore(pBtn, fsBtn || null);
      }

      if (!existingTheme) {
        const tBtn = document.createElement('button');
        tBtn.type = 'button';
        tBtn.id = 'themeBtn';
        tBtn.className = 'icon-btn';
        syncThemeBtn(tBtn);
        tBtn.addEventListener('click', toggleTheme);
        toolbar.insertBefore(tBtn, fsBtn || null);
      }
    }

    enhanceSliders();
    if (!isHome()) {
      initGuidedMode();
      initA11yLive();
      bootDataAndExtras();
      document.addEventListener('input', scheduleUrlSync, true);
      document.addEventListener('change', scheduleUrlSync, true);
      document.addEventListener('click', (e) => {
        if (e.target.closest('header .toolbar button, aside .row button')) scheduleUrlSync();
      }, true);
      setTimeout(restoreUrlState, 40);
      if (reducedMq && reducedMq.matches) {
        setTimeout(() => {
          const pb = $('playBtn');
          if (pb && pb.textContent.trim() === 'Szünet') pb.click();
        }, 80);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectHeaderTools);
  } else {
    injectHeaderTools();
  }

  // --- Canvas & 3D helpers ---
  function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    const tw = Math.floor(w * dpr);
    const th = Math.floor(h * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }
    const ctx = canvas.getContext('2d');
    installCtxHooks(ctx, canvas.hasAttribute('data-keep-dark'));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    return { ctx, w, h };
  }

  function exportPNG() {
    const mainCv = document.querySelector('.canvas-wrap canvas');
    if (!mainCv) return;
    const graphCv = $('graphCanvas');
    const hasGraph = !!(graphCv && graphCv.width > 0 && graphCv.height > 0);
    const dpr = window.devicePixelRatio || 1;
    const pad = hasGraph ? Math.round(12 * dpr) : 0;
    const graphTargetH = hasGraph ? Math.round(graphCv.height * (mainCv.width / Math.max(1, graphCv.width))) : 0;
    const out = document.createElement('canvas');
    out.width = mainCv.width;
    out.height = mainCv.height + (hasGraph ? graphTargetH + pad : 0);
    const octx = out.getContext('2d');

    const isDark = isDarkTheme();
    octx.fillStyle = isDark ? '#141417' : '#ffffff';
    octx.fillRect(0, 0, out.width, out.height);

    const step = Math.round(18 * dpr);
    const dotR = Math.max(1, 0.85 * dpr);
    octx.fillStyle = isDark ? '#27272a' : '#e5e5e5';
    for (let y = Math.floor(step / 2); y < out.height; y += step) {
      for (let x = Math.floor(step / 2); x < out.width; x += step) {
        octx.beginPath();
        octx.arc(x, y, dotR, 0, Math.PI * 2);
        octx.fill();
      }
    }

    // Native dark-mode canvas colors mean no CSS filter hack is needed during export
    octx.drawImage(mainCv, 0, 0, mainCv.width, mainCv.height);
    if (hasGraph) {
      octx.fillStyle = isDark ? '#27272a' : '#e5e5e5';
      octx.fillRect(0, mainCv.height, out.width, Math.max(1, Math.round(dpr)));
      octx.drawImage(graphCv, 0, mainCv.height + pad, out.width, graphTargetH);
    }

    const title = (document.querySelector('header h1') && document.querySelector('header h1').textContent) || 'Fizikaszertár';
    octx.save();
    octx.font = `600 ${Math.round(12 * dpr)}px ui-monospace, SFMono-Regular, Consolas, monospace`;
    octx.fillStyle = isDark ? 'rgba(244,244,245,0.52)' : 'rgba(17,17,17,0.45)';
    octx.textAlign = 'right';
    octx.textBaseline = 'bottom';
    octx.fillText(`fizikaszertar.hu · ${title}`, out.width - Math.round(12 * dpr), out.height - Math.round(8 * dpr));
    octx.restore();

    const slug = (getDemoFileName() || 'fizikaszertar').replace(/\.html$/i, '');
    const a = document.createElement('a');
    a.download = `${slug}.png`;
    a.href = out.toDataURL('image/png');
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, label, lineWidth = 2.5) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 4) return;
    const ang = Math.atan2(dy, dx);
    const head = Math.min(12, len * 0.35);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = 'bold 14px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(label, x2 + 6, y2 - 4);
    }
    ctx.restore();
  }

  function shadeColor(hex, intensity) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * intensity)));
    const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * intensity)));
    const b = Math.min(255, Math.max(0, Math.round((n & 255) * intensity)));
    return `rgb(${r},${g},${b})`;
  }

  function faceNormal(a, b, c) {
    const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
    const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    return { x: nx / len, y: ny / len, z: nz / len };
  }

  function attachOrbit(cv, st, onDraw, { onInteract, defaultYaw = 0.65, defaultPitch = 0.42 } = {}) {
    const pointers = new Map();
    let lastPinchDist = 0;
    if (!cv.hasAttribute('tabindex')) cv.tabIndex = 0;

    cv.addEventListener('keydown', (e) => {
      let moved = false;
      if (e.key === 'ArrowLeft') { st.yaw -= 0.12; moved = true; }
      else if (e.key === 'ArrowRight') { st.yaw += 0.12; moved = true; }
      else if (e.key === 'ArrowUp') { st.pitch = Math.max(-1.45, st.pitch - 0.1); moved = true; }
      else if (e.key === 'ArrowDown') { st.pitch = Math.min(1.45, st.pitch + 0.1); moved = true; }
      else if (e.key === '+' || e.key === '=') { st.zoom = Math.min(2.2, st.zoom * 1.1); moved = true; }
      else if (e.key === '-') { st.zoom = Math.max(0.5, st.zoom * 0.9); moved = true; }
      if (moved) {
        e.preventDefault();
        if (onInteract) onInteract();
        onDraw();
      }
    });

    cv.addEventListener('pointerdown', (e) => {
      cv.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (onInteract) onInteract();
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        lastPinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      }
    });

    cv.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      const prev = pointers.get(e.pointerId);
      const cur = { x: e.clientX, y: e.clientY };
      pointers.set(e.pointerId, cur);

      if (pointers.size === 1) {
        st.yaw += (cur.x - prev.x) * 0.01;
        st.pitch = Math.max(-1.45, Math.min(1.45, st.pitch + (cur.y - prev.y) * 0.01));
        onDraw();
      } else if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastPinchDist > 0) {
          st.zoom = Math.max(0.5, Math.min(2.2, st.zoom * (dist / lastPinchDist)));
          onDraw();
        }
        lastPinchDist = dist;
      }
    });

    const endPtr = (e) => { pointers.delete(e.pointerId); lastPinchDist = 0; };
    cv.addEventListener('pointerup', endPtr);
    cv.addEventListener('pointercancel', endPtr);

    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      st.zoom = Math.max(0.5, Math.min(2.2, st.zoom * (e.deltaY > 0 ? 0.92 : 1.08)));
      onDraw();
    }, { passive: false });

    document.querySelectorAll('.vbtn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (onInteract) onInteract();
        document.querySelectorAll('.vbtn').forEach(b => b.classList.toggle('active', b === btn));
        const v = btn.dataset.view;
        if (v === 'front') { st.yaw = 0; st.pitch = 0; }
        else if (v === 'top') { st.yaw = 0; st.pitch = 1.42; }
        else { st.yaw = defaultYaw; st.pitch = defaultPitch; }
        onDraw();
      });
    });
  }

  function bindSlider(id, valId, formatFn, onChange) {
    const el = $(id);
    const update = () => {
      const v = parseFloat(el.value);
      updateSliderFill(el);
      if (valId && $(valId)) $(valId).textContent = formatFn(v);
      onChange(v);
    };
    el.addEventListener('input', update);
    updateSliderFill(el);
    if (valId && $(valId)) $(valId).textContent = formatFn(parseFloat(el.value));
    return el;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  }

  function bindShortcuts({ onPlay, onReset }) {
    const fsBtn = $('fsBtn');
    if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space' && onPlay) { e.preventDefault(); onPlay(); }
      else if ((e.key === 'r' || e.key === 'R') && onReset) onReset();
      else if (e.key === 's' || e.key === 'S') exportPNG();
      else if (e.key === 'p' || e.key === 'P') printWorksheet(currentDemoMeta);
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (e.key === 'h' || e.key === 'H') togglePresenter();
    });
    window.addEventListener('orientationchange', () => setTimeout(() => window.dispatchEvent(new Event('resize')), 120));
  }

  global.Phys = {
    $, fmt, setupCanvas, drawArrow, shadeColor, faceNormal, attachOrbit,
    bindSlider, updateSliderFill, toggleFullscreen, toggleTheme, togglePresenter,
    toggleLargeText, exportPNG, openShareModal, printWorksheet, applyPresetObj,
    bindShortcuts, reducedMotion: !!(reducedMq && reducedMq.matches),
    _remapColor: remapColor, _scaleFont: scaleFont, _evaluateChallenge: evaluateChallenge
  };
})(window);
