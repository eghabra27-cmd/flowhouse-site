/* flowhouse editorial homepage — header, menu, accordion, reveals, lookbook arrows, parallax */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header: transparent over hero, solid after; hide on scroll down, show on scroll up
  var nav = document.querySelector('[data-rd-nav]');
  var hero = document.querySelector('.rd-hero');
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    var past = hero ? y > hero.offsetHeight - 90 : y > 40;
    nav.classList.toggle('is-solid', past);
    if (!document.body.classList.contains('rd-menu-open')) {
      nav.classList.toggle('is-hidden', y > lastY && y > 600);
    }
    lastY = y;
  }
  if (nav) { window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

  // Full-screen menu
  var btn = document.querySelector('[data-rd-menu]');
  var panel = document.querySelector('[data-rd-menu-panel]');
  function setMenu(open) {
    document.body.classList.toggle('rd-menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (btn && panel) {
    btn.addEventListener('click', function () { setMenu(!document.body.classList.contains('rd-menu-open')); });
    panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // Class-format accordion (first one open)
  var items = document.querySelectorAll('[data-rd-acc] .rd-acc__item');
  items.forEach(function (it, i) {
    var b = it.querySelector('.rd-acc__btn');
    if (i === 1) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    b.addEventListener('click', function () {
      var open = it.classList.contains('is-open');
      items.forEach(function (o) { o.classList.remove('is-open'); o.querySelector('.rd-acc__btn').setAttribute('aria-expanded', 'false'); });
      if (!open) { it.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  // Reveals
  var els = document.querySelectorAll('[data-rv],[data-rv-img]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Lookbook arrows
  var rail = document.querySelector('[data-house-rail]');
  if (rail) {
    var step = function (d) {
      var c = rail.querySelector('.rd-look');
      var w = c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0) : 320;
      rail.scrollBy({ left: d * w, behavior: reduce ? 'auto' : 'smooth' });
    };
    var p = document.querySelector('[data-house-prev]'), n = document.querySelector('[data-house-next]');
    if (p) p.addEventListener('click', function () { step(-1); });
    if (n) n.addEventListener('click', function () { step(1); });
  }

  // Gentle parallax on the wide studio image
  var wide = document.querySelector('.rd-exp__wide img');
  if (wide && !reduce) {
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        var r = wide.parentNode.getBoundingClientRect();
        var prog = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        wide.style.transform = 'translateY(' + (-(Math.min(Math.max(prog, 0), 1)) * 16) + '%)';
        tick = false;
      });
    }, { passive: true });
  }
})();
