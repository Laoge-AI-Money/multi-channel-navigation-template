import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'config/site.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
for (const item of [...config.shops, ...config.agents]) {
  if (!html.includes(`data-track="${item.id}"`)) throw new Error(`Missing entry: ${item.id}`);
  if (!html.includes(item.url.replaceAll('&', '&amp;'))) throw new Error(`Missing URL: ${item.id}`);
}
if (html.includes('{{')) throw new Error('Unfilled template placeholder');
if (html.match(/class="entry-button"/g)?.length !== config.shops.length + config.agents.length) throw new Error('Wrong button count');
console.log('Built HTML contains every configured entry and no unfilled fields.');
