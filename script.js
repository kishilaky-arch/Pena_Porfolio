// ===== Welcome screen =====

(function () {
    // ---- Settings you can change ----
    var MESSAGE = "Hello, I'm Kyla!";   
    var TYPING_SPEED = 90;              
    var SHOW_ONLY_ONCE = false;         

    var welcome = document.getElementById('welcome');
    if (!welcome) return;

    var typed = document.getElementById('welcome-typed');
    var sub = document.getElementById('welcome-sub');
    var btn = document.getElementById('enter-btn');
    var greeting = document.getElementById('greeting');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    
    if (SHOW_ONLY_ONCE) {
        try {
            if (sessionStorage.getItem('welcomeSeen') === '1') {
                welcome.remove();
                return;
            }
        } catch (e) {}
    }

    document.body.classList.add('no-scroll');

        // Always start at the top (ignore a saved scroll position or a #contact in the URL)
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    function showButton() {
        sub.classList.add('show');
        btn.classList.add('show');
        btn.focus({ preventScroll: true });
    }

    function typeText(i) {
        typed.textContent = MESSAGE.slice(0, i);
        if (i < MESSAGE.length) {
            setTimeout(function () { typeText(i + 1); }, TYPING_SPEED);
        } else {
            setTimeout(showButton, 300);
        }
    }

    function enter() {
        if (welcome.classList.contains('hide')) return;
        welcome.classList.add('hide');
        document.body.classList.remove('no-scroll');

        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

        if (SHOW_ONLY_ONCE) {
            try { sessionStorage.setItem('welcomeSeen', '1'); } catch (e) {}
        }

        if (greeting) {
            greeting.style.animation = 'none';
            void greeting.offsetWidth;
            greeting.style.animation = '';
        }

        setTimeout(function () { welcome.remove(); }, 800);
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