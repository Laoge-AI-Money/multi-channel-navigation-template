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
