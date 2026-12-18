// Repository verification script: checks all demos, single-source-of-truth catalog,
// DOM ID cross-references in pedagogy/challenges, QR selfTest, PWA files & README links.
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const { DEMOS, GLOSSARY } = require(path.join(root, 'js/demos-data.js'));
const qr = require(path.join(root, 'js/qr.js'));

const origAssert = console.assert;
const throwAssert = (label) => (ok, ...a) => {
  if (!ok) throw new Error(`${label}: ${a.join(' ')}`);
};

// 1. Validate core JS syntax & QR self-test
new Function(fs.readFileSync(path.join(root, 'js/core.js'), 'utf8'));
new Function(fs.readFileSync(path.join(root, 'js/demos-data.js'), 'utf8'));
new Function(fs.readFileSync(path.join(root, 'js/qr.js'), 'utf8'));
console.assert = throwAssert('js/qr.js');
qr.selfTest();
console.assert = origAssert;

// 2. Validate index.html & PWA files
const idxHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (/<style>/.test(idxHtml)) throw new Error('index.html must not contain inline <style>');
if (!idxHtml.includes('js/demos-data.js')) throw new Error('index.html must load js/demos-data.js');
const idxScripts = [...idxHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
new Function(idxScripts[idxScripts.length - 1]);

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
if (!manifest.name || !manifest.start_url) throw new Error('Invalid manifest.json');
if (!fs.existsSync(path.join(root, 'sw.js'))) throw new Error('Missing sw.js');

// 3. Validate data/demos.json parity (canonical single-source-of-truth check)
const jsonPath = path.join(root, 'data/demos.json');
if (!fs.existsSync(jsonPath)) throw new Error('Missing data/demos.json');
const jsonDemos = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
if (JSON.stringify(jsonDemos) !== JSON.stringify(DEMOS)) {
  throw new Error('data/demos.json is out of sync with js/demos-data.js');
}

// 4. Validate CSS removed legacy canvas invert filter
const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
if (/invert\(0\.92\)/.test(css)) throw new Error('css/style.css still contains legacy invert(0.92) filter');
if (!css.includes('prefers-reduced-motion')) throw new Error('css/style.css missing prefers-reduced-motion');
if (!css.includes('@media print')) throw new Error('css/style.css missing @media print worksheet styles');

// 5. Validate every demo HTML + selfTest() + pedagogy DOM IDs
const seen = new Set();
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const allHtmlIds = (html) => new Set([...html.matchAll(/\bid=['"]([^'"]+)['"]/g)].map((m) => m[1]));

const checkPresetIds = (rel, ids, preset, label) => {
  if (!preset) return;
  for (const id of preset.act || []) {
    if (!ids.has(id)) throw new Error(`${rel}: ${label} references missing button id #${id}`);
  }
  for (const id of Object.keys(preset.set || {})) {
    if (!ids.has(id)) throw new Error(`${rel}: ${label} references missing input id #${id}`);
  }
};

let passed = 0;
for (const d of DEMOS) {
  if (seen.has(d.file)) throw new Error(`Duplicate demo entry: ${d.file}`);
  seen.add(d.file);
  const full = path.join(root, d.file);
  if (!fs.existsSync(full)) throw new Error(`Missing demo file: ${d.file}`);

  // Pedagogy completeness
  if (!Array.isArray(d.grades) || !d.grades.length || !d.gradeLabel) throw new Error(`${d.file}: missing grades/gradeLabel`);
  if (!d.realLife) throw new Error(`${d.file}: missing realLife`);
  if (!d.misconception || !d.misconception.myth || !d.misconception.truth) throw new Error(`${d.file}: missing misconception`);
  if (!d.predict || !d.predict.q || !Array.isArray(d.predict.options) || d.predict.options.length < 2) throw new Error(`${d.file}: missing predict`);
  if (!Array.isArray(d.challenges) || d.challenges.length !== 3) throw new Error(`${d.file}: must have exactly 3 challenges`);
  if (!d.teacher || !d.teacher.plan) throw new Error(`${d.file}: missing teacher note`);
  if (!readme.includes(d.file)) throw new Error(`README.md missing link to ${d.file}`);

  const html = fs.readFileSync(full, 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const js = scripts[scripts.length - 1];
  new Function(js);

  const marker = js.indexOf('// --- DOM ---') !== -1 ? '// --- DOM ---' : '// --- State & DOM ---';
  const cut = js.indexOf(marker);
  if (cut === -1) throw new Error(`Missing DOM marker in ${d.file}`);
  const needsClose = /^\s*\(\s*function/.test(js);
  const phys = js.slice(0, cut) + (needsClose ? '\n})();' : '');

  console.assert = throwAssert(d.file);
  new Function(phys)();

  if (/fillStyle\s*=\s*['"]#ffffff['"];\s*\r?\n\s*(?:ctx|simCtx)\.fillRect\(\s*0\s*,\s*0\s*,\s*w\s*,\s*h\s*\)/.test(html)) {
    throw new Error(`${d.file}: still has white fillRect`);
  }
  if (/accent-color/.test(html)) throw new Error(`${d.file}: still has inline accent-color`);
  if (d.file.includes('geo-') && /<style>/.test(html)) throw new Error(`${d.file}: still has inline <style>`);
  if (!html.includes('előadói mód')) throw new Error(`${d.file}: missing H shortcut hint`);

  // Cross-check every pedagogy/challenge DOM ID exists in the HTML
  const ids = allHtmlIds(html);
  checkPresetIds(d.file, ids, d.misconception.preset, 'misconception.preset');
  checkPresetIds(d.file, ids, d.predict.setup, 'predict.setup');
  for (const ch of d.challenges) {
    const ck = ch.check || {};
    if (ck.active && !ids.has(ck.active)) throw new Error(`${d.file}: challenge active missing #${ck.active}`);
    for (const id of Object.keys(ck.checked || {})) if (!ids.has(id)) throw new Error(`${d.file}: challenge checked missing #${id}`);
    for (const id of Object.keys(ck.sliders || {})) if (!ids.has(id)) throw new Error(`${d.file}: challenge sliders missing #${id}`);
    for (const id of Object.keys(ck.readouts || {})) if (!ids.has(id)) throw new Error(`${d.file}: challenge readouts missing #${id}`);
  }
  passed++;
}
console.assert = origAssert;

// 6. Verify template & README assets
const tplHtml = fs.readFileSync(path.join(root, 'demos/_template.html'), 'utf8');
const tplJs = [...tplHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).pop();
new Function(tplJs);
for (const m of readme.matchAll(/src="(assets\/[^"]+)"/g)) {
  if (!fs.existsSync(path.join(root, m[1]))) throw new Error(`Missing README asset: ${m[1]}`);
}

console.log(`ALL OK: ${passed} demos, ${Object.keys(GLOSSARY).length} glossary terms, demos.json, QR, PWA, README & DOM IDs verified.`);
