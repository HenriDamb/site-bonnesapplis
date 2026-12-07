#!/usr/bin/env node
// One-off migration: the apps' privacy policies and terms of use of inflexion-ai.com -> legal/<id>/*.md.
// node tools/extract-legal.mjs <inflexion-ai-website folder> [id ...]
// Reads (never writes) <website>/privacy-<id>.html and terms-<id>.html for the structure (which keys, in which
// order, as headings, paragraphs or list items) and <website>/js/translations.js for the French and English texts.
// Writes legal/<id>/privacy-fr.md, privacy-en.md, terms-fr.md, terms-en.md (front matter: title, updated).
// Links to privacy-<id>.html become /<id>/privacy/; contact.html becomes the absolute inflexion-ai.com URL.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const web = resolve(process.argv[2] ?? '');
if (!process.argv[2] || !existsSync(join(web, 'js/translations.js'))) {
  console.error('usage: node tools/extract-legal.mjs <inflexion-ai-website folder> [id ...]');
  process.exit(1);
}
const site = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const T = vm.runInNewContext(readFileSync(join(web, 'js/translations.js'), 'utf8') + '\n;translations');
const SKIP = new Set(['subpal']); // not one of the free apps
const ids = process.argv.slice(3).length ? process.argv.slice(3)
  : readdirSync(web).map(f => f.match(/^privacy-(.+)\.html$/)?.[1]).filter(id => id && !SKIP.has(id) && existsSync(join(web, `terms-${id}.html`)));
const problems = [];

const entities = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
// Markdown-escape plain text (md.mjs: \ escapes, ** and * emphasis, [links], line-start blocks).
const escText = s => s.replace(/([\\`*\[\]])/g, '\\$1');
const escLineStart = s => s.replace(/^(#|[-+]\s|\d+[.)]\s|\|)/, '\\$1');
function htmlToMd(html, id) {
  let out = '';
  const re = /<(\/?)([a-z]+)([^>]*)>|([^<]+)/gi;
  let m; const stack = [];
  while ((m = re.exec(html))) {
    if (m[4] != null) { out += escText(entities(m[4])); continue; }
    const [, close, tag, attrs] = m; const t = tag.toLowerCase();
    if (t === 'strong' || t === 'b') out += '**';
    else if (t === 'em' || t === 'i') out += '*';
    else if (t === 'br') out += '\\\n';
    else if (t === 'a' && !close) { stack.push(link(attrs.match(/href="([^"]*)"/)?.[1] ?? '', id)); out += '['; }
    else if (t === 'a' && close) out += `](${stack.pop()})`;
    else problems.push(`${id}: unexpected <${close}${tag}> in ${html.slice(0, 60)}`);
  }
  return out.trim();
}
function link(href, id) {
  let m;
  if ((m = href.match(/^privacy-(.+)\.html(#.*)?$/))) return `/${m[1]}/privacy/${m[2] ?? ''}`;
  if ((m = href.match(/^terms-(.+)\.html(#.*)?$/))) return `/${m[1]}/terms/${m[2] ?? ''}`;
  if (href === 'contact.html') return 'https://www.inflexion-ai.com/contact.html';
  if (/^https?:\/\//.test(href)) return href;
  problems.push(`${id}: relative link ${href} kept as an inflexion-ai.com URL`);
  return `https://www.inflexion-ai.com/${href}`;
}

// The page's structure: the data-i18n elements of the content area, in order, plus list boundaries.
function structure(file) {
  const html = readFileSync(file, 'utf8');
  const start = html.indexOf('<section class="page-header"'), end = html.indexOf('<!-- Footer');
  const area = html.slice(start, end);
  const items = [];
  const re = /<(h[1-6]|p|li|a)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>|<(\/?)ul\b[^>]*>/g;
  let m;
  while ((m = re.exec(area))) {
    if (m[1]) items.push({ tag: m[1], key: m[2] });
    else items.push({ tag: m[3] ? '/ul' : 'ul' });
  }
  // Text in the content area that is not translated (it would be lost): report it.
  const bare = area.replace(/<div class="privacy-commitment-icon">[^<]*<\/div>/g, '').replace(/<(h[1-6]|p|li|a|span)\b[^>]*data-i18n[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/<!--[\s\S]*?-->/g, '')
    .split(/\s{2,}|\n/).map(s => s.trim()).filter(s => s && !/^[\p{Emoji}️‍\s]+$/u.test(s) && !/^-->$/.test(s));
  if (bare.length) problems.push(`${file}: untranslated text ${JSON.stringify(bare)}`);
  return items;
}

function render(items, lang, id, kind) {
  const tr = T[lang];
  const get = key => {
    const v = tr[key];
    if (v == null) { problems.push(`${id} ${kind} ${lang}: missing key ${key}`); return ''; }
    return htmlToMd(v, id);
  };
  let title = '', updated = '';
  const blocks = [];
  let list = null;
  for (const it of items) {
    if (it.tag === 'ul') { list = []; continue; }
    if (it.tag === '/ul') { if (list?.length) blocks.push(list.map(x => `- ${x}`).join('\n')); list = null; continue; }
    const text = get(it.key);
    if (it.tag === 'h1') { title = text; continue; }
    if (/\.updated$/.test(it.key)) { updated = text; continue; }
    if (/^h[2-6]$/.test(it.tag)) { if (list) { blocks.push(list.map(x => `- ${x}`).join('\n')); list = null; } blocks.push(`${'#'.repeat(+it.tag[1])} ${text}`); continue; }
    if (it.tag === 'a') { blocks.push(`[${text}](${link('contact.html', id)})`); continue; } // the contact link, alone on its line
    // The commitment grid (icons + short paragraphs) becomes a list.
    if (/\.(commitment|commit)\./.test(it.key) && it.tag === 'p') {
      const prev = blocks[blocks.length - 1];
      if (prev?.startsWith('- ')) blocks[blocks.length - 1] += `\n- ${text}`; else blocks.push(`- ${text}`);
      continue;
    }
    if (list) list.push(text); else blocks.push(escLineStart(text));
  }
  const fm = `---\ntitle: ${title.replace(/\\(.)/g, '$1')}\nupdated: ${updated.replace(/\\(.)/g, '$1')}\n---\n\n`;
  return fm + blocks.join('\n\n') + '\n';
}

let n = 0;
for (const id of ids) {
  const dir = join(site, 'legal', id);
  mkdirSync(dir, { recursive: true });
  for (const kind of ['privacy', 'terms']) {
    const file = join(web, `${kind}-${id}.html`);
    if (!existsSync(file)) { problems.push(`${id}: no ${kind}-${id}.html`); continue; }
    const items = structure(file);
    for (const lang of ['fr', 'en']) { writeFileSync(join(dir, `${kind}-${lang}.md`), render(items, lang, id, kind)); n++; }
  }
}
console.log(`${n} files written for ${ids.length} apps: ${ids.join(', ')}`);
for (const p of problems) console.log(`problem: ${p}`);
process.exitCode = problems.length ? 1 : 0;
