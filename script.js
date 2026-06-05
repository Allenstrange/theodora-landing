/* =========================================================
   THEODORA OPARA — INTERACTIONS
   - Nav scroll state + mobile toggle
   - Reveal-on-scroll
   - Animated stat counters
   - Animated progress rings
   - Smooth scroll for in-page links
   ========================================================= */

(function () {
    'use strict';

    // ---------- NAV SCROLL STATE ----------
    const nav = document.getElementById('nav');
    const onScroll = () => {
        if (window.scrollY > 24) {
            nav.classList.add('is-scrolled');
        } else {
            nav.classList.remove('is-scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- MOBILE NAV TOGGLE ----------
    const burger = document.getElementById('navBurger');
    if (burger) {
        burger.addEventListener('click', () => {
            const open = nav.classList.toggle('is-mobile-open');
            burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        // Close menu on link click
        nav.querySelectorAll('.nav__links a').forEach((a) => {
            a.addEventListener('click', () => {
                nav.classList.remove('is-mobile-open');
                burger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ---------- REVEAL ON SCROLL ----------
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-visible');
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // ---------- ANIMATED STAT COUNTERS ----------
    const counters = document.querySelectorAll('.stat__num');
    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target, 10) || 0;
        const duration = 1600;
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.floor(eased * target).toString();
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = target.toString();
        };
        requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
        const co = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        animateCounter(e.target);
                        co.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.5 }
        );
        counters.forEach((el) => co.observe(el));
    } else {
        counters.forEach(animateCounter);
    }

    // ---------- ANIMATED PROGRESS RINGS ----------
    const rings = document.querySelectorAll('.ring');
    const animateRing = (el) => {
        const value = parseInt(el.dataset.value, 10) || 0;
        // Animate --p from 0 -> value
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.style.setProperty('--p', (eased * value).toFixed(1));
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
        const ro = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        animateRing(e.target);
                        ro.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.4 }
        );
        rings.forEach((el) => ro.observe(el));
    } else {
        rings.forEach(animateRing);
    }

    // ---------- SMOOTH SCROLL (for older browsers) ----------
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (ev) => {
            const id = a.getAttribute('href');
            if (id.length < 2) return;
            const target = document.querySelector(id);
            if (!target) return;
            ev.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 60;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // ---------- CURRENT YEAR (footer) ----------
    const y = document.querySelector('[data-year]');
    if (y) y.textContent = new Date().getFullYear();
})();
