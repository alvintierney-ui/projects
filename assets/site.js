(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    cards.forEach(function (c) { c.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.01, rootMargin: '100px 0px' });
    cards.forEach(function (c, i) {
      c.style.transitionDelay = Math.min(i * 55, 380) + 'ms';
      io.observe(c);
    });
    setTimeout(function () { cards.forEach(function (c) { c.classList.add('in'); }); }, 1200);
  }
  cards.forEach(function (card) {
    card.addEventListener('pointermove', function (ev) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((ev.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((ev.clientY - r.top) / r.height * 100) + '%');
    });
  });
})();
