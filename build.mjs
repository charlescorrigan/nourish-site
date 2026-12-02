// Nourish site build: injects content/site.json into src/index.template.html
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');

const content  = JSON.parse(readFileSync(join(root, 'content/site.json'), 'utf8'));
const template = readFileSync(join(root, 'src/index.template.html'), 'utf8');

const missing = [];
const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!(key in content)) { missing.push(key); return ''; }
  return content[key];
});

if (missing.length) {
  console.error('Missing content keys:', [...new Set(missing)].join(', '));
  process.exit(1);
}

mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'index.html'), html);

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from)) {
    const s = join(from, entry), d = join(to, entry);
    if (statSync(s).isDirectory()) copyTree(s, d);
    else if (entry.endsWith('.b64')) writeFileSync(d.slice(0, -4), Buffer.from(readFileSync(s, 'utf8').trim(), 'base64')); // binary assets stored as text
    else writeFileSync(d, readFileSync(s));
  }
}
copyTree(join(root, 'static'), dist);

const leftover = (html.match(/\{\{\w+\}\}/g) || []);
if (leftover.length) { console.error('Unresolved tokens:', leftover); process.exit(1); }
console.log(`Built dist/index.html (${(html.length/1024).toFixed(1)} KB) from ${Object.keys(content).length} content fields.`);
// Nourish site build: injects content/site.json into src/index.template.html
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');

const content  = JSON.parse(readFileSync(join(root, 'content/site.json'), 'utf8'));
const template = readFileSync(join(root, 'src/index.template.html'), 'utf8');

const missing = [];
const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!(key in content)) { missing.push(key); return ''; }
  return content[key];
});

if (missing.length) {
  console.error('Missing content keys:', [...new Set(missing)].join(', '));
  process.exit(1);
}

mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'index.html'), html);

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from)) {
    const s = join(from, entry), d = join(to, entry);
    if (statSync(s).isDirectory()) copyTree(s, d);
    else writeFileSync(d, readFileSync(s));
  }
}
copyTree(join(root, 'static'), dist);

const leftover = (html.match(/\{\{\w+\}\}/g) || []);
if (leftover.length) { console.error('Unresolved tokens:', leftover); process.exit(1); }
console.log(`Built dist/index.html (${(html.length/1024).toFixed(1)} KB) from ${Object.keys(content).length} content fields.`);
