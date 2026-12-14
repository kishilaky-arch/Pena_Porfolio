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