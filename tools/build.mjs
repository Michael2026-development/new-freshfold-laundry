/* Inlines styles/ and scripts/ into dist/index.html for a portable single-file build */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

html = html.replace(/^\s*<link rel="stylesheet" href="(styles\/[^"]+)">\s*$/gm, (_, rel) => {
  const css = fs.readFileSync(path.join(root, rel), 'utf8').trim();
  return `  <style>\n${css}\n  </style>`;
});
html = html.replace(/^\s*<script src="(scripts\/[^"]+)"><\/script>\s*$/gm, (_, rel) => {
  const js = fs.readFileSync(path.join(root, rel), 'utf8').trim();
  return `  <script>\n${js}\n  </script>`;
});

if (/href="styles\//.test(html) || /src="scripts\//.test(html)) {
  throw new Error('Unresolved local asset in built HTML');
}
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.copyFileSync(path.join(root, 'favicon.svg'), path.join(root, 'dist/favicon.svg'));
fs.writeFileSync(path.join(root, 'dist/index.html'), html);
console.log(`Built dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);
