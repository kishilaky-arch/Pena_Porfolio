// ===== Welcome screen =====
// Shows a full-screen greeting first. The portfolio appears after "Enter Portfolio" is clicked.

(function () {
    // ---- Settings you can change ----
    var MESSAGE = "Hello, I'm Kyla!";   // text that gets typed out
    var TYPING_SPEED = 90;              // milliseconds per letter
    var SHOW_ONLY_ONCE = false;         // true = skip the welcome screen after the first visit in a tab

    var welcome = document.getElementById('welcome');
    if (!welcome) return;

    var typed = document.getElementById('welcome-typed');
    var sub = document.getElementById('welcome-sub');
    var btn = document.getElementById('enter-btn');
    var greeting = document.getElementById('greeting');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Jump to the very top instantly (no smooth-scroll animation)
    function goTop() {
        var root = document.documentElement;
        var prev = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        root.style.scrollBehavior = prev;
    }

    // Skip the welcome screen if it was already seen in this tab
    if (SHOW_ONLY_ONCE) {
        try {
            if (sessionStorage.getItem('welcomeSeen') === '1') {
                welcome.remove();
                return;
            }
        } catch (e) {}
    }

    // Stop the page from scrolling behind the welcome screen
    document.body.classList.add('no-scroll');

    // Always start at the top: ignore the browser's saved scroll position and any #hash in the URL
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    goTop();
    window.addEventListener('load', goTop);
    window.addEventListener('pageshow', goTop);

    function showButton() {
        sub.classList.add('show');
        btn.classList.add('show');
        btn.focus({ preventScroll: true });
    }

    // Types the message one letter at a time
    function typeText(i) {
        typed.textContent = MESSAGE.slice(0, i);
        if (i < MESSAGE.length) {
            setTimeout(function () { typeText(i + 1); }, TYPING_SPEED);
        } else {
            setTimeout(showButton, 300);
        }
    }

    // Fades the welcome screen away and reveals the front page
    function enter() {
        if (welcome.classList.contains('hide')) return;
        welcome.classList.add('hide');
        document.body.classList.remove('no-scroll');
        goTop();

        if (SHOW_ONLY_ONCE) {
            try { sessionStorage.setItem('welcomeSeen', '1'); } catch (e) {}
        }

        // Replay the hero greeting animation so it plays when the page is revealed
        if (greeting) {
            greeting.style.animation = 'none';
            void greeting.offsetWidth;
            greeting.style.animation = '';
        }

        setTimeout(function () {
            welcome.remove();
            goTop();
        }, 800);
    }

    btn.addEventListener('click', enter);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') enter();   // Esc skips the welcome screen
    });

    if (reduceMotion) {
        typed.textContent = MESSAGE;
        showButton();
    } else {
        typeText(0);
    }
})();


// ===== Contact popup =====
(function () {
    var dialog = document.getElementById('contact-dialog');
    var openBtn = document.getElementById('contact-btn');
    var closeBtn = document.getElementById('contact-close');
    if (!dialog || !openBtn) return;

    openBtn.addEventListener('click', function () { dialog.showModal(); });
    closeBtn.addEventListener('click', function () { dialog.close(); });

    // Click outside the box to close it
    dialog.addEventListener('click', function (e) {
        if (e.target === dialog) dialog.close();
    });
})();