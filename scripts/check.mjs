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
for (const imagePath of [config.contact.wechatQr, config.community.wechatGroup.qrCode, config.community.qqChannel.qrCode, 'assets/template-preview.png'].filter(Boolean)) {
  if (!fs.existsSync(path.join(root, 'dist', imagePath))) throw new Error(`Missing image: ${imagePath}`);
}
const expectedDisabled = [config.community.wechatGroup, config.community.qqChannel].filter(item => !item.enabled).length;
if ((html.match(/aria-disabled="true"/g) || []).length !== expectedDisabled) throw new Error('Community status does not match configuration');
for (const item of [config.community.wechatGroup, config.community.qqChannel]) {
  if (item.enabled && !html.includes((item.url || item.qrCode).replaceAll('&', '&amp;'))) throw new Error(`Missing community entry: ${item.title}`);
}
if (!html.includes('id="copy-qq"') || !html.includes('id="qr-dialog"')) throw new Error('Contact controls missing');
console.log('Built HTML contains every configured entry and no unfilled fields.');
