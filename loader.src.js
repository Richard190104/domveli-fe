// Jediný súbor, ktorý Shoptet načítava. Verzia sa doplní pri builde.
(function () {
  var BASE = 'https://richard190104.github.io/domveli-fe/';
  var V = '__VERSION__';
  var b = document.body.classList;

  var FILES = [
    { css: 'css/blog.css' },
    { css: 'css/domveli-cencule.css', when: 'type-product' },
    { css: 'css/domveli-cencule.css', when: 'in-index' },
    { css: 'css/domveli-cart-popup.css' },
    { css: 'css/domveli-checkout.css' },
    { css: 'css/domveli-footer.css' },
    { css: 'css/domveli-home-benefits.css', when: 'in-index' },
    { css: 'css/domveli-home-layout.css', when: 'in-index' },
    { css: 'css/domveli-listing.css' },
    { css: 'css/domveli-navbar.css' },
    { css: 'css/domveli-notifications.css' },
    { css: 'css/domveli-rozpocet.css', when: 'in-index' },
    { css: 'css/domveli-product.css' },
    { css: 'css/domveli.css' },
    { css: 'css/profile.css' },
    { js: 'scripts/domveli-config-loader.js' },
    { js: 'scripts/domveli-carousel.js' },
    { js: 'scripts/domveli-footer.js' },
    { js: 'scripts/domveli-notifications.js' },
    { js: 'scripts/domveli-cart-popup.js' },
    { js: 'scripts/domveli-menu-alt.js' },
    { js: 'scripts/domveli-mobile-menu.js' },
    { js: 'scripts/domveli-gift-bar.js' },
    { js: 'scripts/domveli-sticky-menu.js' },
    { js: 'scripts/domveli-share.js', when: 'in-blog' },
    { js: 'scripts/domveli.js', when: 'in-index' },
    { js: 'scripts/domveli-home-benefits.js', when: 'in-index' },
    { js: 'scripts/domveli-listing.js', when: 'type-category' },
    { js: 'scripts/domveli-filter.js', when: 'type-category' },
    { js: 'scripts/domveli-product-benefits.js', when: 'type-product' },
    { js: 'scripts/domveli-gallery-tracking.js', when: 'type-product' },
    { js: 'scripts/domveli-related.js', when: 'type-product' },
    { js: 'scripts/domveli-cencule.js', when: 'type-product' },
    { js: 'scripts/domveli-cencule.js', when: 'in-index' },
    { js: 'scripts/domveli-rozpocet.js', when: 'in-index' },
    { js: 'scripts/domveli-blog.js', when: 'in-blog' },
    { js: 'scripts/domveli-empty-cart.js', when: 'in-kosik' }
  ];

  // Konfigurácia sa začne sťahovať hneď, nie až po načítaní modulov.
  var CONFIG_URL = 'https://richard190104.github.io/domveli-be/config.json';
  if (b.contains('in-index')) {
    try { window.__dvConfigFetch = fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'omit' }); } catch (e) {}
  }

  FILES.forEach(function (f) {
    if (f.when && !b.contains(f.when)) return;
    if (f.css) {
      // CSS, ktoré je už v hlavičke Shoptetu, sa nesťahuje druhýkrát.
      if (document.querySelector('link[href*="' + BASE + f.css + '"]')) return;
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = BASE + f.css + '?v=' + V;
      document.head.appendChild(l);
    }
    if (f.js) {
      var s = document.createElement('script');
      var pl = document.createElement('link');
      pl.rel = 'modulepreload';
      pl.href = BASE + f.js + '?v=' + V;
      document.head.appendChild(pl);
      s.type = 'module';
      s.src = BASE + f.js + '?v=' + V;
      document.head.appendChild(s);
    }
  });
})();
