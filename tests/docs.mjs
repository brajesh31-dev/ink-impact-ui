import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = 'https://brajesh31-dev.github.io/ink-impact-ui/';
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const faults = [];
const seen = new Set();
let checked = 0;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === '_site') return [];
    const p = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(p) : [p];
  });
}
function cleanMarkdown(text) {
  let fence = null;
  return text.split(/\r?\n/).filter(line => {
    const match = line.trim().match(/^(`{3,}|~{3,})/);
    if (match) {
      const marker = match[1][0];
      if (!fence) fence = marker;
      else if (fence === marker) fence = null;
      return false;
    }
    return fence === null;
  }).join('\n').split(/<!--[^]*?-->/g).join('\n');
}
function slugify(text) {
  // This is an offline Markdown heading projection, never an HTML sanitizer.
  // A separator prevents adjacent fragments from forming a new markup token.
  return text.split(/<[^>]+>/g).join(' ').toLowerCase().trim()
    .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '')
    .replace(/\s+/g, '-');
}
// Regression cases: stripping markup must not glue separated fragments back
// into a comment opener or tag. Ordinary heading anchors remain unchanged.
assert.equal(cleanMarkdown('<!<!-- comment -->-- sample'), '<!\n-- sample');
assert.equal(slugify('<code>Inline title</code>'), 'inline-title');
assert.equal(slugify('first<em></em>second'), 'first-second');
function headingAnchors(file) {
  const counts = new Map();
  const anchors = new Set();
  for (const line of cleanMarkdown(fs.readFileSync(file, 'utf8')).split('\n')) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*$/);
    if (!match) continue;
    const baseSlug = slugify(match[1]);
    const previous = counts.get(baseSlug) ?? 0;
    counts.set(baseSlug, previous + 1);
    anchors.add(previous ? baseSlug + '-' + previous : baseSlug);
  }
  return anchors;
}
const rel = p => path.relative(root, p).split(path.sep).join('/');
function checkLocal(owner, target) {
  checked++;
  let resource;
  let fragment;
  try {
    const hash = target.indexOf('#');
    fragment = hash < 0 ? '' : decodeURIComponent(target.slice(hash + 1));
    const raw = hash < 0 ? target : target.slice(0, hash);
    if (raw.startsWith(base)) {
      const url = new URL(raw);
      const relative = decodeURIComponent(url.pathname.slice('/ink-impact-ui/'.length));
      resource = path.resolve(root, relative || 'index.html');
    } else if (/^[a-z][a-z\d+.-]*:/i.test(raw) || raw.startsWith('//')) {
      // External references are not fetched by this deterministic offline gate.
      return;
    } else {
      const withoutQuery = decodeURIComponent(raw.split('?')[0]);
      resource = withoutQuery ? path.resolve(path.dirname(owner), withoutQuery) : owner;
    }
  } catch (error) {
    faults.push(rel(owner) + ': malformed target ' + target);
    return;
  }
  if (resource !== root && !resource.startsWith(root + path.sep)) {
    faults.push(rel(owner) + ': target escapes repository ' + target);
    return;
  }
  if (!fs.existsSync(resource)) {
    faults.push(rel(owner) + ': missing path ' + target);
    return;
  }
  if (fragment && resource.toLowerCase().endsWith('.md') && fs.statSync(resource).isFile() && !headingAnchors(resource).has(fragment)) {
    faults.push(rel(owner) + ': missing Markdown anchor ' + target);
  }
}

const markdown = walk(root).filter(file => file.toLowerCase().endsWith('.md'));
for (const file of markdown) {
  const text = cleanMarkdown(fs.readFileSync(file, 'utf8'));
  for (const match of text.matchAll(/!?\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
    const key = rel(file) + '\0' + target;
    if (seen.has(key)) continue;
    seen.add(key);
    checkLocal(file, target);
  }
}

const expected = new Set();
for (const item of catalog.components) {
  const runtime = 'components/' + item.slug + '.js';
  const guide = 'docs/' + item.slug + '.md';
  const demo = item.demo ?? 'examples/' + item.slug + '.html';
  const types = item.types ?? 'types/' + item.slug + '.d.ts';
  const guidePath = path.join(root, guide);
  expected.add(guide);
  for (const file of [runtime, guide, demo, types]) {
    if (!fs.existsSync(path.join(root, file))) faults.push('catalog missing ' + file);
  }
  if (fs.existsSync(guidePath)) {
    const text = fs.readFileSync(guidePath, 'utf8');
    for (const target of [runtime, demo, types]) {
      if (!text.includes('../' + target)) faults.push(guide + ': missing direct developer reference ' + target);
    }
    if (!text.includes('## Verification evidence')) faults.push(guide + ': missing verification scope section');
  }
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const target of [guide, runtime, base + demo, types]) {
    if (!readme.includes('](' + target + ')')) faults.push('README missing actual catalog reference ' + target);
  }
}
assert.equal(expected.size, catalog.components.length, 'duplicate component guide');
if (faults.length) {
  console.error(faults.join('\n'));
  process.exitCode = 1;
} else {
  console.log('PASS docs: ' + markdown.length + ' Markdown files, ' + checked + ' distinct link references, ' + expected.size + ' actual catalog guides/runtime/demo/type links');
}
