/* flowhouse redesign v2 — menu, active nav, Spotify card, accordion, reveals, lookbook arrows */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;

  // Active nav link
  var page = body.getAttribute('data-page');
  if (page) document.querySelectorAll('[data-nav="' + page + '"]').forEach(function (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'page'); });

  // Full-screen menu
  var btn = document.querySelector('[data-rd-menu]');
  var panel = document.querySelector('[data-rd-menu-panel]');
  function setMenu(open) {
    body.classList.toggle('rd-menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    body.style.overflow = open ? 'hidden' : '';
  }
  if (btn && panel) {
    btn.addEventListener('click', function () { setMenu(!body.classList.contains('rd-menu-open')); });
    panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // Spotify card: tucks up under the header once the banner scrolls away; closable
  var spot = document.querySelector('[data-rd-spot]');
  if (spot) {
    var x = spot.querySelector('[data-rd-spot-close]');
    if (x) x.addEventListener('click', function () { spot.classList.add('is-closed'); });
    var onS = function () { spot.classList.toggle('is-scrolled', window.scrollY > 30); spot.classList.toggle('is-compact', window.scrollY > 420); };
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }

  // Class-format accordion (first open)
  var items = document.querySelectorAll('[data-rd-acc] .rd-acc__item');
  items.forEach(function (it, i) {
    var b = it.querySelector('.rd-acc__btn');
    if (i === 0) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    b.addEventListener('click', function () {
      var open = it.classList.contains('is-open');
      items.forEach(function (o) { o.classList.remove('is-open'); o.querySelector('.rd-acc__btn').setAttribute('aria-expanded', 'false'); });
      if (!open) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  // Reveals
  var els = document.querySelectorAll('[data-rv]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Lookbook arrows
  var rail = document.querySelector('[data-house-rail]');
  if (rail) {
    var step = function (d) {
      var c = rail.querySelector('.rd-look');
      var w = c ? c.getBoundingClientRect().width + 16 : 300;
      rail.scrollBy({ left: d * w * 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    var p = document.querySelector('[data-house-prev]'), n = document.querySelector('[data-house-next]');
    if (p) p.addEventListener('click', function () { step(-1); });
    if (n) n.addEventListener('click', function () { step(1); });
  }
})();

/* The Club: highlight the section-index link for the section in view */
(function () {
  var links = document.querySelectorAll('.club-index a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { links.forEach(function (a) { a.classList.remove('is-active'); }); map[e.target.id] && map[e.target.id].classList.add('is-active'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
})();
