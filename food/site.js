const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll('button');
  const products = document.querySelectorAll('[data-group]');
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const product of products) {
      product.hidden = selected.dataset.filter !== 'All' && product.dataset.group !== selected.dataset.filter;
    }
  });
}

// Keep deep links from the original multilingual gim website working.
if (document.documentElement.dataset.home === 'root') {
  const gimSections = new Set(['#home', '#products', '#why', '#enjoy', '#quality', '#global', '#gallery', '#b2b']);
  if (gimSections.has(window.location.hash)) {
    window.location.replace('gim/index.html' + window.location.search + window.location.hash);
  }
}

// Multilingual layer: keep the original English pages and offer Korean content.
(function () {
  const file = document.documentElement.dataset.home === 'root' ? 'food/i18n.js' : 'i18n.js';
  const script = document.createElement('script');
  script.src = file + '?v=20261221-language-fix2';
  script.onerror = () => console.warn('Language layer could not load');
  document.head.appendChild(script);
})();
