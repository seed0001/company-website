/* Anvil — shared header/footer + interactions */
(function () {
  var ANCHOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>';

  var links = [
    { href: 'index.html', label: 'Product', key: 'product' },
    { href: 'catalog.html', label: 'Catalog', key: 'catalog' },
    { href: 'learn.html', label: 'Learn', key: 'learn' },
    { href: 'pricing.html', label: 'Pricing', key: 'pricing' }
  ];

  var page = document.body.getAttribute('data-page') || '';

  var navLinks = links.map(function (l) {
    return '<a href="' + l.href + '"' + (l.key === page ? ' class="active"' : '') + '>' + l.label + '</a>';
  }).join('');

  var header =
    '<header class="site-header"><div class="container"><nav class="nav">' +
    '<a class="brand" href="index.html"><span class="mark">' + ANCHOR + '</span>Anvil</a>' +
    '<div class="nav-links" id="navlinks">' + navLinks + '</div>' +
    '<div class="nav-cta">' +
    '<a class="btn btn-ghost" href="learn.html">Sign in</a>' +
    '<a class="btn btn-primary" href="download.html">Download</a>' +
    '<button class="nav-toggle" id="navtoggle" aria-label="Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>' +
    '</div></nav></div></header>';

  var footer =
    '<footer class="site-footer"><div class="container">' +
    '<div class="foot-grid">' +
    '<div class="foot-brand"><a class="brand" href="index.html"><span class="mark">' + ANCHOR + '</span>Anvil</a>' +
    '<p>The AI-native business engine you actually own. Runs on your hardware, cloud optional.</p></div>' +
    '<div class="foot-col"><h5>Product</h5><a href="index.html">Overview</a><a href="download.html">Download</a><a href="pricing.html">Pricing</a><a href="catalog.html">Catalog</a></div>' +
    '<div class="foot-col"><h5>Build</h5><a href="learn.html">Learn</a><a href="catalog.html">Become a seller</a><a href="learn.html">SDK docs</a><a href="learn.html">Certification</a></div>' +
    '<div class="foot-col"><h5>Company</h5><a href="index.html">About</a><a href="index.html">Blog</a><a href="index.html">Contact</a><a href="pricing.html">Support</a></div>' +
    '</div>' +
    '<div class="foot-bottom"><span>© 2026 Anvil. Working name — placeholder brand.</span><span>Privacy · Terms · Security</span></div>' +
    '</div></footer>';

  var h = document.getElementById('site-header');
  var f = document.getElementById('site-footer');
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  var toggle = document.getElementById('navtoggle');
  if (toggle) toggle.addEventListener('click', function () {
    document.getElementById('navlinks').classList.toggle('open');
  });

  /* catalog live search + filter */
  var search = document.getElementById('catalog-search');
  if (search) {
    function apply() {
      var q = search.value.toLowerCase();
      var active = Array.prototype.slice.call(document.querySelectorAll('.filter-cat:checked')).map(function (c) { return c.value; });
      document.querySelectorAll('.plugin').forEach(function (p) {
        var text = p.getAttribute('data-name').toLowerCase() + ' ' + p.getAttribute('data-desc').toLowerCase();
        var cat = p.getAttribute('data-cat');
        var matchQ = text.indexOf(q) !== -1;
        var matchC = active.length === 0 || active.indexOf(cat) !== -1;
        p.style.display = (matchQ && matchC) ? 'flex' : 'none';
      });
    }
    search.addEventListener('input', apply);
    document.querySelectorAll('.filter-cat').forEach(function (c) { c.addEventListener('change', apply); });
  }
})();
