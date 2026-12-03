(function () {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.card').forEach(function (c, i) {
    c.style.transitionDelay = Math.min(i * 60, 420) + 'ms';
    io.observe(c);
  });
  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (ev) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((ev.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((ev.clientY - r.top) / r.height * 100) + '%');
    });
  });
})();
