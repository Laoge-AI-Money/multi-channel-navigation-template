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
  const contact = new URL(config.contact.url);
  if (!['https:', 'mailto:'].includes(contact.protocol)) throw new Error('Contact URL must use HTTPS or mailto');
  if (!/^[a-zA-Z0-9/_-]+\.svg$/.test(config.logo)) throw new Error('Logo must be a local SVG path');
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
  CONTACT_DESCRIPTION: config.contact.description, CONTACT_LABEL: config.contact.label,
  CONTACT_URL: config.contact.url
};
for (const [key, value] of Object.entries(fields)) html = html.replaceAll(`{{${key}}}`, escapeHtml(value));
html = html.replace('{{SHOPS}}', cards(config.shops)).replace('{{AGENTS}}', cards(config.agents)).replace('{{FAQ}}', faq).replace('{{JSON_LD}}', schema);
const dist = path.join(root, 'dist');
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });
fs.writeFileSync(path.join(dist, 'index.html'), html);
for (const name of ['styles.css', 'app.js']) fs.copyFileSync(path.join(root, 'src', name), path.join(dist, 'assets', name));
fs.copyFileSync(path.join(root, config.logo), path.join(dist, config.logo));
fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log(`Built ${dist} with ${config.shops.length} shops and ${config.agents.length} partner channels.`);
