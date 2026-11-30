
/* DOMVELI | Benefity pod nákupným panelom | v4.0 */
(() => {
  'use strict';

  if (!document.body.classList.contains('type-product')) return;

  const ICONS = {
    truck: '<rect x="1" y="6" width="14" height="10" rx="1"/><path d="M15 10h4l3 3v3h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="18.5" cy="17.5" r="1.8"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    back: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    box: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>'
  };

  const ITEMS = [
    ['truck', 'Doprava od 3,90 €', 'Nad 60 € zadarmo'],
    ['card', 'Platba kartou alebo dobierkou', 'Vyberte si, čo vám vyhovuje'],
    ['back', 'Vrátenie do 14 dní', 'Jednoduché vrátenie tovaru'],
    ['box', 'Odosielame nasledujúci pracovný deň', 'Vybavíme čo najrýchlejšie']
  ];

  function init() {
    const cartPanel = document.querySelector('.p-detail .p-image-wrapper') || document.querySelector('.p-detail .p-to-cart-block');
    if (!cartPanel || document.querySelector('.dv-benefits')) return;

    const box = document.createElement('div');
    box.className = 'dv-benefits';
    box.innerHTML = ITEMS.map(([icon, title, text]) =>
      '<div class="dv-benefit">' +
        '<span class="dv-benefit__icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[icon] + '</svg></span>' +
        '<div><p class="dv-benefit__title">' + title + '</p>' +
        '<p class="dv-benefit__text">' + text + '</p></div>' +
      '</div>'
    ).join('');

    const inner = cartPanel.closest('.p-detail-inner');
    if (inner) inner.insertAdjacentElement('afterend', box);
    else cartPanel.insertAdjacentElement('afterend', box);
  }


  // Zvýraznenie aktuálnej dostupnosti u dodávateľa nad popisom produktu.
  function initSupplierStock() {
    const form = document.querySelector('#product-detail-form');
    if (!form) return;

    function renderSupplierStock() {
      const label = form.querySelector('.detail-parameters .availability-label');
      const text = label ? label.textContent.replace(/\s+/g, ' ').trim() : '';
      const match = text.match(/^Skladom u dodávateľa[.\s]*(.*)$/i);
      let banner = document.querySelector('.dv-supplier-stock');

      form.querySelectorAll('.dv-supplier-stock-source').forEach(row => {
        if (!match || row !== label.closest('tr')) row.classList.remove('dv-supplier-stock-source');
      });
      if (!match) {
        if (banner) banner.remove();
        return;
      }

      const anchor = document.querySelector('.p-detail .p-short-description') || form;
      if (!banner) {
        banner = document.createElement('div');
        banner.className = 'dv-supplier-stock';
        banner.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M1 5h14v12H1zM15 9h4l3 4v4h-7"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/></svg>' +
          '<div><strong>Skladom u dodávateľa</strong><p></p></div>';
        anchor.insertAdjacentElement('beforebegin', banner);
      }
      const delivery = banner.querySelector('p');
      if (delivery.textContent !== match[1]) delivery.textContent = match[1];
      delivery.hidden = !match[1];
      const row = label.closest('tr');
      if (row) row.classList.add('dv-supplier-stock-source');
    }

    renderSupplierStock();
    new MutationObserver(renderSupplierStock).observe(form, {
      childList: true, subtree: true, characterData: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSupplierStock);
  } else {
    initSupplierStock();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
