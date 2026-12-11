/* Products dropdown in the header: hover or focus opens it on desktop, the arrow button toggles it everywhere. */
(function () {
  'use strict';
  function boot() {
    document.querySelectorAll('.nav-dd').forEach(function (dd) {
      var btn = dd.querySelector('.nav-dd__toggle');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = !dd.classList.contains('is-open');
        dd.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function (e) {
        if (!dd.contains(e.target) && window.matchMedia('(min-width: 901px)').matches) {
          dd.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
      dd.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          dd.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
          if (document.activeElement && dd.contains(document.activeElement)) document.activeElement.blur();
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
