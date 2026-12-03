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
for (const url of [config.project.url, config.repositoryUrl, config.contact.qqUrl]) {
  if (!html.includes(url.replaceAll('&', '&amp;'))) throw new Error(`Missing public link: ${url}`);
}
for (const imagePath of [config.contact.wechatQr, 'assets/template-preview.png']) {
  if (!fs.existsSync(path.join(root, 'dist', imagePath))) throw new Error(`Missing image: ${imagePath}`);
}
if (config.community.wechatGroup.enabled === false && config.community.qqChannel.enabled === false) {
  if ((html.match(/aria-disabled="true"/g) || []).length !== 2) throw new Error('Closed communities must not have links');
}
if (!html.includes('id="copy-qq"') || !html.includes('id="qr-dialog"')) throw new Error('Contact controls missing');
console.log('Built HTML contains every configured entry and no unfilled fields.');
