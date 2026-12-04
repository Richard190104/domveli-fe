/* DOMVELI | Mikulášska akcia: banner vedľa hlavného bannera (2/7) | v1.0
   Zobrazuje sa len do 6. 12. 2026. Pôvodný blok .dv-mikulas zo Shoptetu skrýva CSS. */
(() => {
  'use strict';

  const END = new Date('2026-12-06T23:59:59+01:00').getTime();
  if (Date.now() > END) return;

  const CODE = 'MIKULAS10';

  function copy(btn) {
    const label = btn.querySelector('span');
    const done = () => { if (label) { label.textContent = 'Skopírované'; setTimeout(() => { label.textContent = 'Kopírovať'; }, 2000); } };
    try {
      navigator.clipboard.writeText(CODE).then(done, () => {});
    } catch (e) { /* kód je viditeľný, dá sa prepísať ručne */ }
  }

  function mount() {
    const host = document.querySelector('#domveli-home .dv-promo-banners');
    if (!host) return false;
    if (host.querySelector('.dv-promo-card--mikulas')) return true;

    const card = document.createElement('article');
    card.className = 'dv-promo-card dv-promo-card--mikulas';
    card.setAttribute('aria-labelledby', 'dv-mkb-title');
    card.innerHTML =
      '<div class="dv-mkb">' +
      '<span class="dv-mkb__up">Len 4. – 6. decembra</span>' +
      '<p class="dv-mkb__disc">−10 %</p>' +
      '<h2 class="dv-mkb__t" id="dv-mkb-title">Mikulášska nádielka</h2>' +
      '<p class="dv-mkb__d">Zľava 10 % pri nákupe od 60 €. V košíku zadajte kód. Nevzťahuje sa na sety.</p>' +
      '<button type="button" class="dv-mkb__code">' + CODE + '<span>Kopírovať</span></button>' +
      '<small class="dv-mkb__f">Doprava GLS zdarma od 80 €. Hranice nákupu sa počítajú pred uplatnením kódu.</small>' +
      '</div>';
    host.appendChild(card);
    host.classList.add('dv-has-mikulas');
    card.querySelector('.dv-mkb__code').addEventListener('click', e => copy(e.currentTarget));
    return true;
  }

  function init() {
    if (mount()) return;
    // Sekciu môže vytvoriť až domveli.js, preto krátko sledujeme DOM.
    const obs = new MutationObserver(() => { if (mount()) obs.disconnect(); });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), 15000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
