/* =============================================
   KHADER BASHA CATERING – MAIN JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

    // === NAVBAR SCROLL ===
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // === HAMBURGER MENU ===
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    function openMenu() {
        navLinks.classList.add('open');
        hamburger.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            if (navLinks.classList.contains('open')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    overlay.addEventListener('click', closeMenu);

    // Close menu on nav link click
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    // === ACTIVE NAV STATE ===
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(function (link) {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // === CONTACT FORM VALIDATION ===
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let valid = true;

            // Name
            const name = document.getElementById('name');
            const nameError = document.getElementById('nameError');
            if (name && name.value.trim().length < 2) {
                nameError.textContent = 'Please enter your name (at least 2 characters).';
                name.style.borderColor = '#e53e3e';
                valid = false;
            } else if (name && nameError) {
                nameError.textContent = '';
                name.style.borderColor = '';
            }

            // Phone
            const phone = document.getElementById('phone');
            const phoneError = document.getElementById('phoneError');
            if (phone && !/^[\d\s+\-()]{7,15}$/.test(phone.value.trim())) {
                phoneError.textContent = 'Please enter a valid phone number.';
                phone.style.borderColor = '#e53e3e';
                valid = false;
            } else if (phone && phoneError) {
                phoneError.textContent = '';
                phone.style.borderColor = '';
            }

            // Email (optional but validate if filled)
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
                emailError.textContent = 'Please enter a valid email address.';
                email.style.borderColor = '#e53e3e';
                valid = false;
            } else if (email && emailError) {
                emailError.textContent = '';
                email.style.borderColor = '';
            }

            // Message
            const message = document.getElementById('message');
            const messageError = document.getElementById('messageError');
            if (message && message.value.trim().length < 10) {
                messageError.textContent = 'Please enter a message (at least 10 characters).';
                message.style.borderColor = '#e53e3e';
                valid = false;
            } else if (message && messageError) {
                messageError.textContent = '';
                message.style.borderColor = '';
            }

            if (valid) {
                const formSuccess = document.getElementById('formSuccess');
                if (formSuccess) {
                    formSuccess.style.display = 'block';
                    contactForm.reset();
                    setTimeout(function () { formSuccess.style.display = 'none'; }, 6000);
                }
            }
        });

        // Real-time clear errors on input
        contactForm.querySelectorAll('input, textarea').forEach(function (el) {
            el.addEventListener('input', function () {
                this.style.borderColor = '';
                const errorEl = document.getElementById(this.id + 'Error');
                if (errorEl) errorEl.textContent = '';
            });
        });
    }

    // === SCROLL REVEAL ===
    const fadeEls = document.querySelectorAll('.fade-in');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        fadeEls.forEach(function (el) { observer.observe(el); });
    } else {
        fadeEls.forEach(function (el) { el.classList.add('visible'); });
    }

    // === LAZY LOAD IMAGES ===
    if ('IntersectionObserver' in window) {
        const imgObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imgObserver.unobserve(img);
                }
            });
        });
        document.querySelectorAll('img[data-src]').forEach(function (img) {
            imgObserver.observe(img);
        });
    }

    // === SMOOTH SCROLL FOR ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

});