document.getElementById('year').textContent = new Date().getFullYear();

// This is browser-local diagnostic data, not site-wide analytics or sales data.
for (const link of document.querySelectorAll('[data-track]')) {
  link.addEventListener('click', () => {
    const eventName = link.dataset.track;
    try {
      const counts = JSON.parse(localStorage.getItem('navigation_demo_clicks') || '{}');
      counts[eventName] = (Number(counts[eventName]) || 0) + 1;
      localStorage.setItem('navigation_demo_clicks', JSON.stringify(counts));
    } catch { /* Private browsing may disable storage. */ }
    if (typeof window.gtag === 'function') window.gtag('event', eventName, { link_url: link.href });
    if (typeof window.umami?.track === 'function') window.umami.track(eventName);
    window.dispatchEvent(new CustomEvent('navigation:entry-click', { detail: { eventName, url: link.href } }));
  });
}

const copyButton = document.getElementById('copy-qq');
const copyFeedback = document.getElementById('copy-feedback');
copyButton?.addEventListener('click', async () => {
  const qq = copyButton.dataset.qq;
  try {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(qq);
      } catch {
        if (!copyLegacy(qq)) throw new Error('Copy unavailable');
      }
    } else if (!copyLegacy(qq)) {
      throw new Error('Copy unavailable');
    }
    copyFeedback.textContent = `已复制 QQ：${qq}`;
  } catch {
    copyFeedback.textContent = `复制失败，请手动复制 QQ：${qq}`;
  }
});

function copyLegacy(value) {
  const field = document.createElement('textarea');
  try {
    field.value = value;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

const qrDialog = document.getElementById('qr-dialog');
document.getElementById('qr-open')?.addEventListener('click', () => qrDialog.showModal());
document.getElementById('qr-close')?.addEventListener('click', () => qrDialog.close());
qrDialog?.addEventListener('click', event => { if (event.target === qrDialog) qrDialog.close(); });
