import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'config/site.json'), 'utf8'));
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function validate() {
  const ids = new Set();
  for (const [group, items] of [['shop', config.shops], ['agent', config.agents]]) {
    if (!Array.isArray(items)) throw new Error(`${group} entries must be an array`);
    for (const item of items) {
      if (!new RegExp(`^${group}_[a-z0-9_]+$`).test(item.id) || ids.has(item.id)) throw new Error(`Invalid or duplicate ID: ${item.id}`);
      ids.add(item.id);
      if (!item.name || !item.description || !item.url) throw new Error(`Incomplete entry: ${item.id}`);
      const url = new URL(item.url);
      if (!['https:', 'http:'].includes(url.protocol)) throw new Error(`Unsafe URL: ${item.id}`);
    }
  }
  if (!Array.isArray(config.faq)) throw new Error('faq must be an array');
  for (const value of [config.project.url, config.repositoryUrl, config.contact.qqUrl]) {
    if (new URL(value).protocol !== 'https:') throw new Error('Project and QQ URLs must use HTTPS');
  }
  if (!/^\d{5,15}$/.test(config.contact.qq)) throw new Error('Invalid QQ number');
  if (!config.contact.qqUrl.includes(`uin=${config.contact.qq}`)) throw new Error('QQ URL does not match QQ number');
  if (!/^[a-zA-Z0-9/_-]+\.svg$/.test(config.logo)) throw new Error('Logo must be a local SVG path');
  for (const imagePath of [config.contact.wechatQr, config.community.wechatGroup.qrCode, config.community.qqChannel.image].filter(Boolean)) {
    if (!/^assets\/[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(imagePath) || !fs.existsSync(path.join(root, imagePath))) throw new Error(`Invalid or missing image: ${imagePath}`);
  }
  for (const item of [config.community.wechatGroup, config.community.qqChannel]) {
    if (item.url && new URL(item.url).protocol !== 'https:') throw new Error('Community URL must use HTTPS');
  }
  if (config.community.wechatGroup.enabled && !config.community.wechatGroup.qrCode && !config.community.wechatGroup.url) throw new Error('Enabled WeChat group requires QR image or URL');
  if (config.community.qqChannel.enabled && !config.community.qqChannel.url) throw new Error('Enabled QQ channel requires URL');
}
validate();

function cards(items) {
  return items.map(item => `<article class="entry-card${item.featured ? ' featured' : ''}">
    <span class="tag">${escapeHtml(item.tag || '资源入口')}</span>
    <h3>${escapeHtml(item.name)}</h3>
    <p>${escapeHtml(item.description)}</p>
    <p class="audience">适合：${escapeHtml(item.audience || '需要更多选择的访客')}</p>
    <a class="entry-button" data-track="${escapeHtml(item.id)}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer nofollow">${escapeHtml(item.button || '查看入口')}</a>
  </article>`).join('\n');
}
const faq = config.faq.map(item => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join('\n');
function communityCard(item, kind) {
  const destination = item.url || (kind === 'wechat' ? item.qrCode : '');
  const label = kind === 'wechat' && !item.url ? '查看群二维码' : '进入交流';
  const action = item.enabled ? `<a class="button primary" href="${escapeHtml(destination)}" target="_blank" rel="noopener noreferrer">${label}</a>` : '<span class="button disabled" aria-disabled="true">筹备中</span>';
  const qr = item.enabled && kind === 'wechat' && item.qrCode ? `<img class="group-qr" src="${escapeHtml(item.qrCode)}" alt="${escapeHtml(item.title)}的微信群二维码" loading="lazy">` : '';
  const cover = item.enabled && kind === 'qq' && item.image ? `<img class="community-cover" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}的频道封面图" loading="lazy">` : '';
  return `<article class="community-card"><span class="community-icon" aria-hidden="true">${kind === 'wechat' ? '微' : 'Q'}</span><div><span class="status">${item.enabled ? '已开放' : '筹备中'}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p>${qr}${cover}${action}</div></article>`;
}
const community = communityCard(config.community.wechatGroup, 'wechat') + communityCard(config.community.qqChannel, 'qq');
const faqSchema = config.faq.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } }));
const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', name: config.siteName, description: config.siteDescription },
  { '@type': 'FAQPage', mainEntity: faqSchema }
] }).replaceAll('<', '\\u003c');
let html = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');
const fields = {
  SITE_NAME: config.siteName, SITE_DESCRIPTION: config.siteDescription,
  HERO_TITLE: config.heroTitle, HERO_SUBTITLE: config.heroSubtitle,
  LOGO: config.logo, CONTACT_TITLE: config.contact.title,
  CONTACT_DESCRIPTION: config.contact.description, CONTACT_QQ: config.contact.qq,
  CONTACT_QQ_URL: config.contact.qqUrl, CONTACT_WECHAT_QR: config.contact.wechatQr,
  PROJECT_TITLE: config.project.title, PROJECT_DESCRIPTION: config.project.description,
  PROJECT_URL: config.project.url, REPOSITORY_URL: config.repositoryUrl,
  COMMUNITY_INTRO: config.community.wechatGroup.enabled || config.community.qqChannel.enabled
    ? '交流网站搭建、运营和开源项目使用经验。下方可查看已开放的入口。'
    : '后续计划建立导航网站搭建、网站运营和开源项目交流社区。目前群聊入口暂未开放。'
};
for (const [key, value] of Object.entries(fields)) html = html.replaceAll(`{{${key}}}`, escapeHtml(value));
html = html.replace('{{SHOPS}}', cards(config.shops)).replace('{{AGENTS}}', cards(config.agents)).replace('{{FAQ}}', faq).replace('{{COMMUNITY}}', community).replace('{{JSON_LD}}', schema);
const dist = path.join(root, 'dist');
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });
fs.writeFileSync(path.join(dist, 'index.html'), html);
for (const name of ['styles.css', 'app.js']) fs.copyFileSync(path.join(root, 'src', name), path.join(dist, 'assets', name));
fs.copyFileSync(path.join(root, config.logo), path.join(dist, config.logo));
fs.copyFileSync(path.join(root, 'docs/screenshots/desktop.png'), path.join(dist, 'assets/template-preview.png'));
for (const imagePath of [config.contact.wechatQr, config.community.wechatGroup.qrCode, config.community.qqChannel.image].filter(Boolean)) {
  fs.copyFileSync(path.join(root, imagePath), path.join(dist, imagePath));
}
fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log(`Built ${dist} with ${config.shops.length} shops and ${config.agents.length} partner channels.`);
