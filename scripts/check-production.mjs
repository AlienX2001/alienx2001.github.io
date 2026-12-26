import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

// Pages publishes the entire output directory, including hidden files.
const required = new Set([
  'index.html', 'resume/index.html', 'Arpit-Nandi-Resume.pdf',
  'favicon.svg', 'preview.png', 'sitemap-index.xml', 'sitemap-0.xml',
  'inter-license.txt', 'newsreader-license.txt',
]);
const assets = /^(?:arpit-nandi\.webp|_astro\/[\w.-]+\.(?:woff2|css|js))$/;
const forbidden = [
  /sourceMappingURL|sourceURL=|@vite\/client|vite-hmr|__vite_ping|astro-dev-toolbar/i,
  /\bdebugger\b|\bconsole\s*\.|\b(?:__DEV__|__DEBUG__|DEBUG|debug)\b\s*["']?\s*[:=]\s*["']?(?:true|1|on)\b/,
  /(?:localhost|127\.0\.0\.1|\[::1\]|file:\/\/|wss?:\/\/)/i,
];

for (const item of await readdir('dist', { recursive: true, withFileTypes: true })) {
  if (item.isDirectory()) continue;
  const file = join(item.parentPath, item.name);
  const key = relative('dist', file).replaceAll('\\', '/');
  assert(item.isFile() && (required.delete(key) || assets.test(key)), 'Unexpected output: ' + key);
  if (!/\.(html|js|css|svg|xml)$/.test(key)) continue;
  const content = await readFile(file, 'utf8');
  for (const pattern of forbidden) {
    assert.doesNotMatch(content, pattern, 'Development code or URL in ' + key);
  }
  if (key.endsWith('.html')) {
    assert.match(content, /<link rel="canonical" href="https:\/\//, 'Missing HTTPS canonical URL');
    assert.doesNotMatch(content, /<script[^>]+src=["'](?:https?:)?\/\//i, 'Unexpected external script');
  }
}
assert.equal(required.size, 0, 'Missing public files: ' + [...required].join(', '));
console.log('Production output checks passed.');
