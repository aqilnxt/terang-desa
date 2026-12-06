#!/usr/bin/env node
// icons.mjs — find, verify, and export Iconify icons. No dependencies, Node >= 18.
//
//   node icons.mjs sets [filter...]                 list icon sets + license
//   node icons.mjs search <set[,set]> <term...>     find real icon names (terms are OR-ed: "gear cog settings")
//   node icons.mjs check <file|name...> [--set p]   verify every icon name (see exit codes)
//   node icons.mjs svg <set:name> [--size 24]       print an inline <svg> with data-icon="set:name"
//
// Options: --limit N (search, default 15), --json (sets, search, check),
//          --set <prefix[,prefix]> (check: names from any other set count as MISSING),
//          --allow-empty (check: finding no icon name is ok instead of exit 3).
// Exit codes: 0 ok · 1 missing / invalid / wrong set / not found · 2 no data (npm and API unreachable)
//             · 3 usage error, file not found, or nothing to check.
// Data source, in order: local cache → npm install into the cache → Iconify API.
// Env: VIBE_ICONS_DIR (cache, default ~/.cache/vibe-icons), ICONIFY_API, VIBE_ICONS_OFFLINE=1 (cache only).

import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const CACHE = process.env.VIBE_ICONS_DIR
  || join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'vibe-icons');
const NM = join(CACHE, 'node_modules');
const API = (process.env.ICONIFY_API || 'https://api.iconify.design').replace(/\/$/, '');
const OFFLINE = process.env.VIBE_ICONS_OFFLINE === '1';
const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:[-_][a-z0-9]+)*$/;

const sources = new Set();

// ---------- data loading ----------

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return null;
  }
}

function npmInstall(pkg) {
  if (OFFLINE) {
    return false;
  }

  try {
    mkdirSync(CACHE, { recursive: true });
    const manifest = join(CACHE, 'package.json');
    if (!existsSync(manifest)) {
      // A manifest keeps earlier installs from being pruned by later ones.
      writeFileSync(manifest, '{ "private": true }\n');
    }
    execFileSync('npm', [
      'install', pkg, '--prefix', CACHE,
      '--no-audit', '--no-fund', '--silent',
      '--fetch-retries=0', '--fetch-timeout=20000',
    ], { stdio: 'ignore', timeout: 120000 });
    return true;
  } catch {
    return false;
  }
}

async function fetchJson(path) {
  if (OFFLINE) {
    return null;
  }

  try {
    const res = await fetch(API + path, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) {
      return null;
    }
    return await res.json();
  } catch {
    return null;
  }
}

async function loadCollections() {
  const file = join(NM, '@iconify', 'collections', 'collections.json');
  if (existsSync(file) || npmInstall('@iconify/collections')) {
    const data = readJson(file);
    if (data) {
      sources.add('npm cache');
      return data;
    }
  }

  const data = await fetchJson('/collections');
  if (data) {
    sources.add('Iconify API');
  }
  return data;
}

const setCache = new Map();

// Full set data from npm (@iconify-json/<prefix>), or null.
function loadSet(prefix) {
  if (setCache.has(prefix)) {
    return setCache.get(prefix);
  }

  const dir = join(NM, '@iconify-json', prefix);
  let data = null;
  if (existsSync(join(dir, 'icons.json')) || npmInstall(`@iconify-json/${prefix}`)) {
    data = readJson(join(dir, 'icons.json'));
    if (data) {
      const meta = readJson(join(dir, 'metadata.json')) || {};
      data.categories = data.categories || meta.categories || {};
      sources.add('npm cache');
    }
  }

  setCache.set(prefix, data);
  return data;
}

// ---------- helpers ----------

function resolveName(set, name) {
  if (set.icons?.[name]) {
    return { name, icon: set.icons[name], transform: {} };
  }

  const alias = set.aliases?.[name];
  if (!alias) {
    return null;
  }

  const parent = resolveName(set, alias.parent);
  if (!parent) {
    return null;
  }

  const t = { ...parent.transform };
  t.rotate = ((t.rotate || 0) + (alias.rotate || 0)) % 4;
  t.hFlip = Boolean(t.hFlip) !== Boolean(alias.hFlip);
  t.vFlip = Boolean(t.vFlip) !== Boolean(alias.vFlip);
  return { name: parent.name, icon: { ...parent.icon, ...pick(alias, ['width', 'height', 'left', 'top']) }, transform: t };
}

function pick(obj, keys) {
  const out = {};
  for (const k of keys) {
    if (obj[k] !== undefined) {
      out[k] = obj[k];
    }
  }
  return out;
}

function scoreName(name, term) {
  if (name === term) {
    return 100;
  }
  if (name.split(/[-_]/).includes(term)) {
    return 60;
  }
  if (name.startsWith(term)) {
    return 40;
  }
  if (name.includes(term)) {
    return 25;
  }
  return 0;
}

function licenseNote(lic = {}) {
  const id = (lic.spdx || lic.title || '').toUpperCase();
  if (!id) {
    return 'check license';
  }
  if (id.includes('NC') || id.includes('GPL')) {
    return 'restricted: check before use';
  }
  if (id.startsWith('CC-BY') || id.startsWith('CC BY')) {
    return 'attribution required';
  }
  return 'ok';
}

function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

function closestPrefix(prefix, collections) {
  let best = null;
  for (const p of Object.keys(collections || {})) {
    const d = editDistance(prefix, p);
    if (d <= 2 && (!best || d < best.d)) {
      best = { p, d };
    }
  }
  return best?.p || null;
}

function parseArgs(argv) {
  const opts = { limit: 15, size: null, json: false, set: null, allowEmpty: false };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--limit') {
      opts.limit = Number(argv[++i]) || 15;
    } else if (a === '--size') {
      opts.size = Number(argv[++i]) || null;
    } else if (a === '--json') {
      opts.json = true;
    } else if (a === '--set') {
      opts.set = (argv[++i] || '').split(',').map((s) => s.trim()).filter(Boolean);
    } else if (a === '--allow-empty') {
      opts.allowEmpty = true;
    } else {
      rest.push(a);
    }
  }
  return { opts, rest };
}

function footer() {
  const src = sources.size ? [...sources].join(' + ') : 'none (offline, or npm and the API are unreachable)';
  console.error(`source: ${src}`);
}

// ---------- commands ----------

async function cmdSets(filters, opts) {
  const all = await loadCollections();
  if (!all) {
    console.error('Cannot load the icon set list (npm and API unreachable).');
    return 2;
  }

  const terms = filters.map((f) => f.toLowerCase());
  const rows = Object.entries(all)
    .filter(([, info]) => !info.hidden)
    .filter(([prefix, info]) => terms.every((t) =>
      `${prefix} ${info.name} ${info.category || ''}`.toLowerCase().includes(t)))
    .map(([prefix, info]) => ({
      prefix,
      name: info.name,
      total: info.total,
      license: info.license?.spdx || info.license?.title || '?',
      note: licenseNote(info.license),
      category: info.category || '',
      multicolor: Boolean(info.palette),
    }));

  if (opts.json) {
    console.log(JSON.stringify(rows, null, 2));
  } else {
    for (const r of rows) {
      console.log([r.prefix, r.name, `${r.total} icons`, r.license, r.note, r.category, r.multicolor ? 'multicolor' : 'mono'].join('\t'));
    }
    console.error(`${rows.length} sets`);
  }
  return 0;
}

async function cmdSearch(args, opts) {
  const [prefixArg, ...rawTerms] = args;
  if (!prefixArg || !rawTerms.length) {
    console.error('usage: search <set[,set]> <term...>');
    return 3;
  }

  const terms = rawTerms.flatMap((t) => t.toLowerCase().split(/\s+/)).filter(Boolean);
  const results = [];
  let unreachable = 0;

  for (const prefix of prefixArg.split(',')) {
    const set = loadSet(prefix);
    if (set) {
      results.push(...searchLocal(prefix, set, terms));
      continue;
    }

    const found = await searchApi(prefix, terms, opts.limit);
    if (found === null) {
      unreachable++;
      console.error(`${prefix}: no data (npm and API unreachable, or unknown set)`);
      continue;
    }
    results.push(...found);
  }

  results.sort((a, b) => b.score - a.score || a.id.length - b.id.length);
  const top = results.slice(0, opts.limit);

  if (opts.json) {
    console.log(JSON.stringify(top, null, 2));
  } else {
    for (const r of top) {
      console.log(r.aliasOf ? `${r.id}\t(alias of ${r.aliasOf})` : r.id);
    }
    if (!top.length) {
      console.error('no match; try synonyms (e.g. "gear cog settings")');
    }
  }
  return unreachable ? 2 : 0;
}

function searchLocal(prefix, set, terms) {
  const cats = Object.entries(set.categories || {});
  const out = [];
  const names = [
    ...Object.entries(set.icons || {}).filter(([, v]) => !v.hidden).map(([n]) => [n, null]),
    ...Object.entries(set.aliases || {}).map(([n, a]) => [n, a.parent]),
  ];

  for (const [name, parent] of names) {
    let score = 0;
    for (const term of terms) {
      const target = parent || name;
      const inCat = cats.some(([cat, list]) => cat.toLowerCase().includes(term) && list.includes(target));
      score += Math.max(scoreName(name, term), inCat ? 10 : 0);
    }
    if (score > 0) {
      out.push({ id: `${prefix}:${name}`, score: parent ? score * 0.9 : score, aliasOf: parent ? `${prefix}:${parent}` : null });
    }
  }
  return out;
}

async function searchApi(prefix, terms, limit) {
  const out = new Map();
  let anyOk = false;
  for (const term of terms) {
    const data = await fetchJson(`/search?query=${encodeURIComponent(term)}&prefix=${encodeURIComponent(prefix)}&limit=${Math.max(limit, 32)}`);
    if (!data) {
      continue;
    }
    anyOk = true;
    sources.add('Iconify API');
    for (const id of data.icons || []) {
      const name = id.split(':')[1];
      const prev = out.get(id)?.score || 0;
      out.set(id, { id, score: prev + Math.max(scoreName(name, term), 5), aliasOf: null });
    }
  }
  return anyOk ? [...out.values()] : null;
}

// Candidates found in files. strict = the text says it is an icon (data-icon, icon="a:b", a CLI argument);
// loose = a `set:name` in backticks, which may also be something else (`node:fs`, `localhost:3000`).
function extractNames(text) {
  const found = new Map();
  const add = (raw, strict) => {
    if (!found.has(raw) || strict) {
      found.set(raw, strict);
    }
  };
  for (const m of text.matchAll(/data-icon="([^"]*)"/g)) {
    add(m[1], true);
  }
  for (const m of text.matchAll(/(?<![\w-])icon="([^"]*:[^"]*)"/g)) {
    add(m[1], true);
  }
  for (const m of text.matchAll(/`([A-Za-z0-9]+(?:-[A-Za-z0-9]+)*:[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*)`/g)) {
    add(m[1], false);
  }
  return found;
}

function typoLimit(prefix) {
  if (prefix.length >= 6) {
    return 2;
  }
  return prefix.length >= 3 ? 1 : 0;
}

async function cmdCheck(args, opts) {
  if (!args.length) {
    console.error('usage: check <file|set:name...> [--set prefix[,prefix]] [--allow-empty]');
    return 3;
  }

  const candidates = new Map();
  const notFiles = [];
  for (const a of args) {
    if (existsSync(a)) {
      for (const [raw, strict] of extractNames(readFileSync(a, 'utf8'))) {
        if (!candidates.has(raw) || strict) {
          candidates.set(raw, strict);
        }
      }
    } else if (a.includes(':')) {
      candidates.set(a, true);
    } else {
      notFiles.push(a);
    }
  }

  const collections = await loadCollections();
  const report = { ok: [], missing: [], unverified: [], ignored: [], filesNotFound: notFiles };
  const reasons = {};
  const byPrefix = new Map();
  const fail = (id, reason) => {
    report.missing.push(id);
    reasons[id] = reason;
  };

  for (const [raw, strict] of candidates) {
    let id = raw;
    if (!NAME_RE.test(raw)) {
      const lower = raw.toLowerCase();
      const lowerOk = NAME_RE.test(lower);
      const knownLower = lowerOk && (!collections || collections[lower.split(':')[0]]);
      if (lowerOk && (strict || knownLower)) {
        fail(raw, `icon names are lowercase: ${lower}`);
      } else if (strict) {
        fail(raw, 'not a valid icon name (set:name, lowercase, a-z 0-9 -)');
      } else {
        report.ignored.push(raw);
      }
      continue;
    }

    const [prefix, name] = id.split(':');
    if (collections && !collections[prefix]) {
      const near = closestPrefix(prefix, collections);
      const isTypo = near && editDistance(prefix, near) <= typoLimit(prefix);
      if (strict || isTypo) {
        fail(id, isTypo ? `unknown set "${prefix}", did you mean "${near}"?` : `unknown set "${prefix}"`);
      } else {
        report.ignored.push(id);
      }
      continue;
    }

    if (opts.set && !opts.set.includes(prefix)) {
      fail(id, `not in the allowed set (${opts.set.join(', ')})`);
      continue;
    }

    if (!byPrefix.has(prefix)) {
      byPrefix.set(prefix, []);
    }
    byPrefix.get(prefix).push(name);
  }

  for (const [prefix, list] of byPrefix) {
    const set = loadSet(prefix);
    if (set) {
      for (const n of list) {
        if (resolveName(set, n)) {
          report.ok.push(`${prefix}:${n}`);
        } else {
          fail(`${prefix}:${n}`, 'not in this set');
        }
      }
      continue;
    }

    const data = await fetchJson(`/${prefix}.json?icons=${list.map(encodeURIComponent).join(',')}`);
    if (!data || typeof data !== 'object') {
      list.forEach((n) => report.unverified.push(`${prefix}:${n}`));
      continue;
    }
    sources.add('Iconify API');
    const notFound = new Set(data.not_found || []);
    for (const n of list) {
      const exists = !notFound.has(n) && (data.icons?.[n] || data.aliases?.[n]);
      if (exists) {
        report.ok.push(`${prefix}:${n}`);
      } else {
        fail(`${prefix}:${n}`, 'not in this set');
      }
    }
  }

  const suggestions = {};
  for (const id of report.missing) {
    if (reasons[id] !== 'not in this set') {
      continue;
    }
    const [prefix, name] = id.split(':');
    const set = loadSet(prefix);
    if (set) {
      suggestions[id] = searchLocal(prefix, set, name.split(/[-_]/))
        .sort((a, b) => b.score - a.score).slice(0, 3).map((r) => r.id);
    }
  }

  const checked = report.ok.length + report.missing.length + report.unverified.length;

  if (opts.json) {
    console.log(JSON.stringify({ ...report, reasons, suggestions, checked }, null, 2));
  } else {
    for (const f of notFiles) {
      console.log(`NOT FOUND   ${f} (no such file, and not a set:name)`);
    }
    for (const id of report.missing) {
      const s = suggestions[id]?.length ? `  → try: ${suggestions[id].join(', ')}` : '';
      console.log(`MISSING     ${id}  (${reasons[id]})${s}`);
    }
    for (const id of report.unverified) {
      console.log(`UNVERIFIED  ${id}`);
    }
    if (report.ignored.length) {
      console.error(`ignored (backticked, not an icon): ${report.ignored.join(', ')}`);
    }
    console.log(`checked ${checked}: ok ${report.ok.length}, missing ${report.missing.length}, unverified ${report.unverified.length}`);
    if (!checked && !opts.allowEmpty) {
      console.log('NOTHING CHECKED: no icon name found (wrong file? pass --allow-empty if that is expected)');
    }
  }

  if (report.missing.length) {
    return 1;
  }
  if (notFiles.length || (!checked && !opts.allowEmpty)) {
    return 3;
  }
  return report.unverified.length ? 2 : 0;
}

async function cmdSvg(args, opts) {
  const id = args[0];
  if (!id || !NAME_RE.test(id)) {
    console.error('usage: svg <set:name> [--size 24]  (name in lowercase)');
    return 3;
  }

  const [prefix, name] = id.split(':');
  let set = loadSet(prefix);
  if (!set) {
    set = await fetchJson(`/${prefix}.json?icons=${encodeURIComponent(name)}`);
    if (set) {
      sources.add('Iconify API');
    }
  }
  if (!set) {
    console.error(`no data for ${prefix} (npm and API unreachable, or unknown set): cannot tell if ${id} exists`);
    return 2;
  }
  const hit = resolveName(set, name);
  if (!hit) {
    console.error(`not found: ${id}`);
    return 1;
  }

  const w = hit.icon.width || set.width || 16;
  const h = hit.icon.height || set.height || 16;
  const left = hit.icon.left || set.left || 0;
  const top = hit.icon.top || set.top || 0;
  let body = hit.icon.body;

  const t = hit.transform;
  const ops = [];
  if (t.hFlip) {
    ops.push(`translate(${w + 2 * left} 0) scale(-1 1)`);
  }
  if (t.vFlip) {
    ops.push(`translate(0 ${h + 2 * top}) scale(1 -1)`);
  }
  if (t.rotate) {
    ops.push(`rotate(${t.rotate * 90} ${left + w / 2} ${top + h / 2})`);
  }
  if (ops.length) {
    body = `<g transform="${ops.join(' ')}">${body}</g>`;
  }

  const size = opts.size ? `${opts.size}` : '1em';
  const height = opts.size ? `${Math.round((opts.size * h) / w)}` : '1em';
  console.log(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${height}" viewBox="${left} ${top} ${w} ${h}" data-icon="${id}" aria-hidden="true">${body}</svg>`);
  return 0;
}

// ---------- main ----------

const [cmd, ...argv] = process.argv.slice(2);
const { opts, rest } = parseArgs(argv);
const commands = { sets: cmdSets, search: cmdSearch, check: cmdCheck, svg: cmdSvg };

if (!commands[cmd]) {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 16).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(cmd ? 3 : 0);
}

const code = await commands[cmd](rest, opts);
footer();
process.exit(code);
