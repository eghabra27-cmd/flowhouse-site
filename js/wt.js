/* Wild Thing-style interactions (Dec 2026): floating nav, class spotlight, gift card amounts. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Nav floats over the hero film, then turns solid once you scroll past it
  var nav = document.querySelector('[data-rd-nav]');
  var hero = document.querySelector('.rd-vhero');
  if (nav && hero) {
    document.body.classList.add('wt-float');
    var onS = function () { nav.classList.toggle('is-solid', window.scrollY > hero.offsetHeight - nav.offsetHeight - 10); };
    window.addEventListener('scroll', onS, { passive: true }); onS();
  }

  // Class spotlight: prev / next, arrow keys, swipe, gentle autoplay
  var spot = document.querySelector('[data-wt-spot]');
  if (spot) {
    var slides = spot.querySelectorAll('.wt-spot__slide'), i = 0, timer;
    var show = function (n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      var img = slides[i].querySelector('img'); if (img) img.loading = 'eager';
    };
    var go = function (d) { show(i + d); restart(); };
    var restart = function () { clearInterval(timer); if (!reduce) timer = setInterval(function () { show(i + 1); }, 7000); };
    spot.querySelector('[data-wt-prev]').addEventListener('click', function () { go(-1); });
    spot.querySelector('[data-wt-next]').addEventListener('click', function () { go(1); });
    spot.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    var x0 = null;
    spot.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    spot.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0 = null; });
    show(0); restart();
  }

  // Gift card: pick an amount, the card and the Send button follow
  var gift = document.querySelector('[data-wt-gift]');
  if (gift) {
    var amts = gift.querySelectorAll('.wt-amt'), send = gift.querySelector('[data-wt-gift-send]'), out = gift.querySelector('[data-wt-gift-amt]');
    var pick = function (b) {
      amts.forEach(function (a) { a.setAttribute('aria-checked', a === b ? 'true' : 'false'); });
      send.href = b.getAttribute('data-href'); out.textContent = b.getAttribute('data-price');
    };
    amts.forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    if (amts[0]) pick(amts[0]);
  }
})();
