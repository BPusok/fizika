// Shared helpers for all physics & geometry demos (classic script, works offline on file://)
(function (global) {
  'use strict';

  const THEME_KEY = 'fizika_theme_mode';
  const mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let themeMode = 'auto';
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 1) => Number(n).toFixed(d).replace('.', ',');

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
  }
  initTheme();

  function toggleTheme() {
    const osDark = !!(mq && mq.matches);
    const opposite = osDark ? 'light' : 'dark';
    const pinnedSame = osDark ? 'dark' : 'light';
    const next = themeMode === 'auto' ? opposite : (themeMode === opposite ? pinnedSame : 'auto');
    applyTheme(next, true);
  }

  function togglePresenter() {
    const on = document.body.classList.toggle('presenter');
    const btn = $('presenterBtn');
    if (btn) btn.classList.toggle('active', on);
    window.dispatchEvent(new Event('resize'));
  }

  function updateSliderFill(el) {
    const min = parseFloat(el.min) || 0;
    const max = parseFloat(el.max) || 100;
    const val = parseFloat(el.value);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    el.style.setProperty('--pct', `${Math.max(0, Math.min(100, pct))}%`);
  }

  // Upgrade every .control range slider with progress fill + click-to-type numeric editing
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

    // Also keep slider fill synced when presets set range.value programmatically
    document.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        requestAnimationFrame(() => document.querySelectorAll('input[type="range"]').forEach(updateSliderFill));
      });
    });
  }

  function injectHeaderTools() {
    if (!document.querySelector('link[rel~="icon"]')) {
      const icon = document.createElement('link');
      icon.rel = 'icon';
      icon.type = 'image/svg+xml';
      icon.href = document.body.classList.contains('home') ? 'assets/favicon.svg' : '../assets/favicon.svg';
      document.head.appendChild(icon);
    }

    const existingTheme = $('themeBtn');
    if (existingTheme) {
      syncThemeBtn(existingTheme);
      existingTheme.addEventListener('click', toggleTheme);
    }

    const toolbar = document.querySelector('header .toolbar');
    if (toolbar) {
      const fsBtn = $('fsBtn');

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectHeaderTools);
  } else {
    injectHeaderTools();
  }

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
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    return { ctx, w, h };
  }

  // Export crisp hi-DPI classroom PNG with Swiss dot-grid background & optional graph strip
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

    const isDark = document.documentElement.dataset.theme === 'dark';
    const keepDark = mainCv.hasAttribute('data-keep-dark');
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

    const drawSource = (src, yOff, targetW, targetH, applyInvert) => {
      octx.save();
      if (applyInvert) octx.filter = 'invert(0.92) hue-rotate(180deg)';
      octx.drawImage(src, 0, yOff, targetW, targetH);
      octx.restore();
    };
    drawSource(mainCv, 0, mainCv.width, mainCv.height, isDark && !keepDark);

    if (hasGraph) {
      octx.fillStyle = isDark ? '#27272a' : '#e5e5e5';
      octx.fillRect(0, mainCv.height, out.width, Math.max(1, Math.round(dpr)));
      drawSource(graphCv, mainCv.height + pad, out.width, graphTargetH, isDark);
    }

    const title = (document.querySelector('header h1') && document.querySelector('header h1').textContent) || 'Fizikaszertár';
    octx.save();
    octx.font = `600 ${Math.round(12 * dpr)}px ui-monospace, SFMono-Regular, Consolas, monospace`;
    octx.fillStyle = isDark ? 'rgba(244,244,245,0.52)' : 'rgba(17,17,17,0.45)';
    octx.textAlign = 'right';
    octx.textBaseline = 'bottom';
    octx.fillText(`fizikaszertar.hu · ${title}`, out.width - Math.round(12 * dpr), out.height - Math.round(8 * dpr));
    octx.restore();

    const slug = (location.pathname.split('/').pop() || 'fizikaszertar').replace(/\.html$/i, '');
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

  // Unified 3D touch/mouse orbit, 2-finger pinch + wheel zoom, and .vbtn view-pill switching
  function attachOrbit(cv, st, onDraw, { onInteract, defaultYaw = 0.65, defaultPitch = 0.42 } = {}) {
    const pointers = new Map();
    let lastPinchDist = 0;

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
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (e.key === 'h' || e.key === 'H') togglePresenter();
    });
    window.addEventListener('orientationchange', () => setTimeout(() => window.dispatchEvent(new Event('resize')), 120));
  }

  global.Phys = {
    $, fmt, setupCanvas, drawArrow, shadeColor, faceNormal, attachOrbit,
    bindSlider, updateSliderFill, toggleFullscreen, toggleTheme, togglePresenter, exportPNG, bindShortcuts
  };
})(window);
