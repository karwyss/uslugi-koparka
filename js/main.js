// ============================================
// INIT LUCIDE ICONS
// ============================================
/* document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavbar();
    initScrollAnimations();
    initMobileMenu();
    initSmoothScroll();
    initCounterAnimation();
    initContactForm();
    initFloatingButton();
    initHeroParallax();
});

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// COUNTER ANIMATION
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const service = formData.get('service');
        const message = formData.get('message');

        const subject = encodeURIComponent(`Zapytanie: ${service || 'Ogólne'}`);
        const body = encodeURIComponent(
            `Imię: ${name}\n` +
            `Telefon: ${phone}\n` +
            `Usługa: ${service || 'Nie wybrano'}\n` +
            `Wiadomość: ${message || 'Brak'}`
        );

        window.location.href = `mailto:wrona@example.com?subject=${subject}&body=${body}`;

        // Show success feedback
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>Wiadomość przygotowana!</span>';
        btn.style.background = '#22c55e';
        btn.style.color = '#fff';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.color = '';
            form.reset();
            lucide.createIcons();
        }, 3000);
    });
}

// ============================================
// FLOATING BUTTON VISIBILITY
// ============================================
function initFloatingButton() {
    const floatingBtn = document.getElementById('floatingCall');
    if (!floatingBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 600) {
            floatingBtn.style.opacity = '1';
            floatingBtn.style.pointerEvents = 'auto';
            floatingBtn.style.transform = 'translateY(0)';
        } else {
            floatingBtn.style.opacity = '0';
            floatingBtn.style.pointerEvents = 'none';
            floatingBtn.style.transform = 'translateY(20px)';
        }
    }, { passive: true });

    // Initial state
    floatingBtn.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    floatingBtn.style.opacity = '0';
    floatingBtn.style.pointerEvents = 'none';
    floatingBtn.style.transform = 'translateY(20px)';
}

// ============================================
// HERO PARALLAX
// ============================================
function initHeroParallax() {
    const heroBg = document.querySelector('.hero-bg-img');
    if (!heroBg) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrolled < heroHeight) {
            heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
        }
    }, { passive: true });
}

document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('contactForm');
    const result = document.getElementById('form-result');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Wizualna informacja o wysyłaniu na przycisku
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Wysyłanie... <span style="display:inline-block; animation: spin 1s linear infinite;">⌛</span>';

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            result.style.display = "block";
            result.style.color = "var(--gray-600)";
            result.innerHTML = "Proszę czekać...";

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let jsonRes = await response.json();
                if (response.status == 200) {
                    result.style.color = "green";
                    result.innerHTML = "Dziękujemy! Wiadomość została wysłana pomyślnie.";
                    form.reset();
                    
                    // Resetowanie wyglądu custom-selecta po wysłaniu
                    const selectTrigger = form.querySelector('.custom-select-trigger span');
                    if (selectTrigger) selectTrigger.textContent = "Wybierz usługę...";
                    const selectValue = document.getElementById('usluga-value');
                    if (selectValue) selectValue.value = "";
                } else {
                    console.log(response);
                    result.style.color = "red";
                    result.innerHTML = jsonRes.message || "Wystąpił błąd. Spróbuj ponownie później.";
                }
            })
            .catch(error => {
                console.log(error);
                result.style.color = "red";
                result.innerHTML = "Coś poszło nie tak! Sprawdź połączenie z internetem.";
            })
            .then(() => {
                // Przywrócenie pierwotnego stanu przycisku
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Ukrycie komunikatu o sukcesie/błędzie po 6 sekundach
                setTimeout(() => {
                    result.style.display = "none";
                }, 6000);
            });
        });
    }

    // --- Kod dla Twojego CUSTOM-SELECTA ---
    // Pilnuje, aby kliknięta opcja zapisała się do ukrytego inputu 'usluga-value'
    const customSelect = document.querySelector('.custom-select');
    if (customSelect) {
        const trigger = customSelect.querySelector('.custom-select-trigger');
        const options = customSelect.querySelectorAll('.custom-option');
        const hiddenInput = document.getElementById('usluga-value');

        trigger.addEventListener('click', function() {
            customSelect.classList.toggle('open');
        });

        options.forEach(option => {
            option.addEventListener('click', function() {
                options.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                customSelect.classList.remove('open');
                trigger.querySelector('span').textContent = this.textContent;
                hiddenInput.value = this.getAttribute('data-value');
            });
        });

        // Zamknięcie selecta przy kliknięciu poza niego
        window.addEventListener('click', function(e) {
            if (!customSelect.contains(e.target)) {
                customSelect.classList.remove('open');
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const customSelect = document.querySelector(".custom-select");
    const trigger = document.querySelector(".custom-select-trigger");
    const options = document.querySelectorAll(".custom-option");
    const hiddenInput = document.getElementById("usluga-value");

    // Otwieranie / Zamykanie listy
    trigger.addEventListener("click", function (e) {
        customSelect.classList.toggle("open");
        e.stopPropagation();
    });

    // Wybór opcji
    options.forEach(option => {
        option.addEventListener("click", function () {
            const value = this.getAttribute("data-value");
            const text = this.textContent;

            // Ustawienie tekstu na widoku i wartości w ukrytym inpucie
            trigger.querySelector("span").textContent = text;
            trigger.querySelector("span").style.color = "#111111"; // Kolor wybranego tekstu
            hiddenInput.value = value;

            // Zaznaczenie aktywnej opcji wizualnie
            options.forEach(opt => opt.classList.remove("selected"));
            this.classList.add("selected");

            customSelect.classList.remove("open");
        });
    });

    // Zamknij dropdown jeśli klikniesz gdziekolwiek indziej na stronie
    window.addEventListener("click", function () {
        customSelect.classList.remove("open");
    });
});

*/

// ============================================
// INIT LUCIDE ICONS & SCRIPTS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavbar();
    initScrollAnimations();
    initMobileMenu();
    initSmoothScroll();
    initCounterAnimation();
    initContactForm(); // Obsługuje wysyłkę Web3Forms i Custom Select
    initFloatingButton();
    initHeroParallax();
});

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// COUNTER ANIMATION
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCounter(el, target);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}

// ============================================
// CONTACT FORM & CUSTOM SELECT
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const result = document.getElementById('form-result');
    const customSelect = document.querySelector('.custom-select');

    // --- STRUKTURA OBSŁUGI DROPDOWNA (Zintegrowana, bez duplikatów) ---
    if (customSelect) {
        const trigger = customSelect.querySelector('.custom-select-trigger');
        const options = customSelect.querySelectorAll('.custom-option');
        const hiddenInput = document.getElementById('usluga-value');

        trigger.addEventListener('click', function(e) {
            customSelect.classList.toggle('open');
            e.stopPropagation(); // Zapobiega natychmiastowemu zamknięciu przez window click
        });

        options.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                const value = this.getAttribute('data-value');
                const text = this.textContent;

                // Wizualna aktualizacja wybranej opcji
                trigger.querySelector('span').textContent = text;
                trigger.querySelector('span').style.color = '#111111';
                hiddenInput.value = value;

                options.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');

                customSelect.classList.remove('open');
            });
        });

        // Zamknięcie selecta przy kliknięciu gdziekolwiek poza nim
        window.addEventListener('click', () => {
            customSelect.classList.remove('open');
        });
    }

    // --- OBSŁUGA WYSYŁKI FORMULARZA (WEB3FORMS) ---
    if (form && result) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Wysyłanie... <span style="display:inline-block; animation: spin 1s linear infinite;">⌛</span>';

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            result.style.display = "block";
            result.style.color = "var(--gray-600)";
            result.innerHTML = "Proszę czekać...";

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let jsonRes = await response.json();
                if (response.status == 200) {
                    result.style.color = "green";
                    result.innerHTML = "Dziękujemy! Wiadomość została wysłana pomyślnie.";
                    form.reset();
                    
                    // Resetowanie wyglądu dropdowna po pomyślnym wysłaniu
                    const selectTrigger = form.querySelector('.custom-select-trigger span');
                    if (selectTrigger) {
                        selectTrigger.textContent = "Wybierz usługę...";
                        selectTrigger.style.color = ""; // Powrót do koloru placeholder'a
                    }
                    const selectValue = document.getElementById('usluga-value');
                    if (selectValue) selectValue.value = "";
                    
                    // Odświeżenie ikon Lucide w formularzu
                    lucide.createIcons();
                } else {
                    result.style.color = "red";
                    result.innerHTML = jsonRes.message || "Wystąpił błąd. Spróbuj ponownie później.";
                }
            })
            .catch(error => {
                console.error(error);
                result.style.color = "red";
                result.innerHTML = "Coś poszło nie tak! Sprawdź połączenie z internetem.";
            })
            .then(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                lucide.createIcons();
                
                setTimeout(() => {
                    result.style.display = "none";
                }, 6000);
            });
        });
    }
}

// ============================================
// FLOATING BUTTON VISIBILITY
// ============================================
function initFloatingButton() {
    const floatingBtn = document.getElementById('floatingCall');
    if (!floatingBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 600) {
            floatingBtn.style.opacity = '1';
            floatingBtn.style.pointerEvents = 'auto';
            floatingBtn.style.transform = 'translateY(0)';
        } else {
            floatingBtn.style.opacity = '0';
            floatingBtn.style.pointerEvents = 'none';
            floatingBtn.style.transform = 'translateY(20px)';
        }
    }, { passive: true });

    floatingBtn.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    floatingBtn.style.opacity = '0';
    floatingBtn.style.pointerEvents = 'none';
    floatingBtn.style.transform = 'translateY(20px)';
}

// ============================================
// HERO PARALLAX
// ============================================
function initHeroParallax() {
    const heroBg = document.querySelector('.hero-bg-img');
    if (!heroBg) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrolled < heroHeight) {
            heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
        }
    }, { passive: true });
}

// ============================================
// COOKIE CONSENT BANNER SYSTEM
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initCookieBanner();
});

function initCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('cookie-accept');

    if (!banner || !acceptBtn) return;

    // Sprawdź, czy użytkownik już wcześniej zaakceptował cookies
    const hasConsented = localStorage.getItem('cookieConsent');

    if (!hasConsented) {
        // Pokazuje pasek z lekkim opóźnieniem (np. po 1.5 sekundy), co wygląda bardzo profesjonalnie
        setTimeout(() => {
            banner.classList.add('show');
            // Jeśli ikona Lucide nie renderuje się automatycznie, wywołujemy odświeżenie ikon
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 1500);
    }

    // Obsługa kliknięcia w przycisk
    acceptBtn.addEventListener('click', () => {
        // Zapisujemy w pamięci przeglądarki informację o akceptacji
        localStorage.setItem('cookieConsent', 'true');
        
        // Chowamy pasek
        banner.classList.remove('show');
    });
}