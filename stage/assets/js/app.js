/* HEESUE KWON — ONLINE STAGE (stage/ sample)
   Language switch: EN (default) | KR | ALL, remembered in localStorage (hk-stage-lang). */
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'hk-stage-lang';
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.lang button'));

  function applyLang(lang) {
    if (lang !== 'en' && lang !== 'kr' && lang !== 'all') lang = 'en';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'kr' ? 'ko' : 'en');
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      applyLang(lang);
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    });
  });

  applyLang(root.getAttribute('data-lang') || 'en');
})();
