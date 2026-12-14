/* ===== Language switch (ALL | EN | KR) - preview mirror only ===== */
(function () {
    var KEY = 'hk-lang';
    var root = document.documentElement;

    function readLang() {
        try {
            var v = localStorage.getItem(KEY);
            if (v === 'en' || v === 'kr') return v;
        } catch (e) {}
        return 'all';
    }

    function applyLang(lang) {
        root.classList.remove('lang-en', 'lang-kr');
        if (lang === 'en') root.classList.add('lang-en');
        else if (lang === 'kr') root.classList.add('lang-kr');
    }

    var lang = readLang();
    applyLang(lang);

    // If one language column is empty, hide only that column so the other keeps its place.
    function flat(el) {
        return (el.textContent || '').replace(/\s+/g, '');
    }
    var boxes = document.querySelectorAll('.title, .text');
    for (var b = 0; b < boxes.length; b++) {
        var kor = null, eng = null, kids = boxes[b].children;
        for (var c = 0; c < kids.length; c++) {
            var el = kids[c];
            if (el.classList.contains('kor_title') || el.classList.contains('kor_text')) kor = el;
            if (el.classList.contains('eng_title') || el.classList.contains('eng_text')) eng = el;
        }
        if (!kor || !eng) continue;
        if (!flat(kor) && flat(eng)) kor.classList.add('is-blank');
        if (!flat(eng) && flat(kor)) eng.classList.add('is-blank');
    }

    // Build the switcher
    var wrap = document.createElement('div');
    wrap.id = 'lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language');

    var langs = [['all', 'ALL'], ['en', 'EN'], ['kr', 'KR']];
    var btns = {};
    for (var i = 0; i < langs.length; i++) {
        if (i) {
            var sep = document.createElement('span');
            sep.className = 'lang-sep';
            sep.textContent = '|';
            wrap.appendChild(sep);
        }
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lang-btn';
        btn.setAttribute('data-lang', langs[i][0]);
        btn.textContent = langs[i][1];
        wrap.appendChild(btn);
        btns[langs[i][0]] = btn;
    }

    function sync() {
        for (var k in btns) {
            if (!btns.hasOwnProperty(k)) continue;
            var on = (k === lang);
            btns[k].classList.toggle('is-active', on);
            btns[k].setAttribute('aria-pressed', on ? 'true' : 'false');
        }
    }
    sync();

    wrap.addEventListener('click', function (e) {
        var t = e.target;
        while (t && t !== wrap && !(t.getAttribute && t.getAttribute('data-lang'))) t = t.parentNode;
        if (!t || t === wrap) return;
        lang = t.getAttribute('data-lang');
        applyLang(lang);
        sync();
        try { localStorage.setItem(KEY, lang); } catch (err) {}
    });

    // Standalone theater pages have no site navigation and no bilingual layout;
    // there the switch would sit on top of a full-screen video and change nothing.
    var nav = document.getElementById('navbar-container') || document.getElementById('navbar-container-page');
    if (nav && nav.parentNode) {
        nav.parentNode.insertBefore(wrap, nav.nextSibling);
    }
})();

    var fontType = ["as", "kom-200", "kom-400", "kom-800", "kom-1000", "kom-200"];
        
     // Shuffle function to randomize fontType array
        function shuffle(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }
        
        // Shuffle the fontType array
        var shuffledFonts = shuffle([...fontType]);

        // Ensure 'kom-1000' is not assigned to menu-2
        while (shuffledFonts[1] === 'kom-1000') {
            shuffledFonts = shuffle([...fontType]);
        }
        
        // "kom-*" fonts carry Latin only, so Korean text falls back to "as" (as-serif)
        function withFallback(font) {
            return font === "as" ? '"as"' : '"' + font + '", "as"';
        }

        // Assign fonts to div elements
        document.getElementById("menu-1").style.fontFamily = withFallback(shuffledFonts[0]);
        document.getElementById("menu-2").style.fontFamily = withFallback(shuffledFonts[1]);
        document.getElementById("menu-3").style.fontFamily = withFallback(shuffledFonts[2]);
        document.getElementById("menu-4").style.fontFamily = withFallback(shuffledFonts[3]);
        document.getElementById("menu-5").style.fontFamily = withFallback(shuffledFonts[4]);
        document.getElementById("menu-6").style.fontFamily = withFallback(shuffledFonts[5]);