/* HEESUE KWON — preview site behaviour
   1) Language tabs: EN (default) | KR | ALL, remembered in localStorage.
   2) Field Notes category tabs on notes.html. */
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'hk-preview-lang';
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang button'));

  function applyLang(lang) {
    if (lang !== 'en' && lang !== 'kr' && lang !== 'all') lang = 'en';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'kr' ? 'ko' : 'en');
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      applyLang(lang);
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    });
  });

  applyLang(root.getAttribute('data-lang') || 'en');

  /* ---- Field Notes filter tabs (notes.html) ---- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.note-tabs button'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.note-card'));

  function filterNotes(filter) {
    tabs.forEach(function (t) {
      t.setAttribute('aria-pressed', t.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    cards.forEach(function (c) {
      var show = filter === 'all' || c.getAttribute('data-cat') === filter;
      if (show) { c.removeAttribute('hidden'); } else { c.setAttribute('hidden', ''); }
    });
  }

  if (tabs.length && cards.length) {
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        filterNotes(t.getAttribute('data-filter'));
      });
    });

    // If arriving via an anchor (e.g. notes.html#note-field), reveal that note's category.
    function openFromHash() {
      var h = location.hash;
      if (!h) return;
      var el;
      try { el = document.querySelector(h); } catch (e) { return; }
      if (el && el.classList.contains('note-card')) {
        filterNotes(el.getAttribute('data-cat'));
        el.scrollIntoView({ block: 'start' });
      }
    }
    window.addEventListener('hashchange', openFromHash);
    openFromHash();
  }
})();
