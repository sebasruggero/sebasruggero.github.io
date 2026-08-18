/* ═══════════════════════════════════════════════════
   PORTFOLIO — Interactive JavaScript
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    const html = document.documentElement;

    // ═══════════════ THEME TOGGLE ═══════════════

    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');

    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
        themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    });


    // ═══════════════ TYPING EFFECT ═══════════════

    const typingEl = document.getElementById('typingText');

    const phrases = {
        en: [
            'Power BI dashboards.',
            'data-driven solutions.',
            'end-to-end analytics.',
            'machine learning models.',
            'business intelligence.',
            'ETL pipelines.',
            'AI-powered apps.'
        ],
        es: [
            'dashboards en Power BI.',
            'soluciones data-driven.',
            'analítica end-to-end.',
            'modelos de machine learning.',
            'business intelligence.',
            'pipelines ETL.',
            'apps con IA.'
        ]
    };

    const savedLang = localStorage.getItem('portfolio-lang') || 'en';
    let currentPhrases = phrases[savedLang];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimeout;

    function typeEffect() {
        const current = currentPhrases[phraseIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingEl.textContent = current.substring(0, charIndex);

        let delay = isDeleting ? 30 : 60;

        if (!isDeleting && charIndex === current.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % currentPhrases.length;
            delay = 400;
        }

        typingTimeout = setTimeout(typeEffect, delay);
    }

    function updateTypingPhrases(lang) {
        currentPhrases = phrases[lang];
        phraseIndex = 0;
        charIndex = 0;
        isDeleting = false;
        clearTimeout(typingTimeout);
        typeEffect();
    }

    typeEffect();


    // ═══════════════ LANGUAGE TOGGLE ═══════════════

    const langToggle = document.getElementById('langToggle');
    const langLabel = langToggle.querySelector('.lang-label');

    html.setAttribute('data-lang', savedLang);
    langLabel.textContent = savedLang === 'en' ? 'ES' : 'EN';

    function applyLanguage(lang) {
        document.querySelectorAll('[data-en]').forEach(el => {
            const text = el.getAttribute('data-' + lang);
            if (text) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    return; // Skip form elements
                }
                if (el.children.length === 0 || el.classList.contains('hero-description') ||
                    el.classList.contains('contact-tagline') || el.tagName === 'P' || el.tagName === 'LABEL') {
                    el.innerHTML = text;
                } else {
                    el.textContent = text;
                }
            }
        });
        updateTypingPhrases(lang);
    }

    applyLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-lang');
        const next = current === 'en' ? 'es' : 'en';
        html.setAttribute('data-lang', next);
        localStorage.setItem('portfolio-lang', next);
        langLabel.textContent = next === 'en' ? 'ES' : 'EN';
        applyLanguage(next);
    });


    // ═══════════════ NAVBAR SCROLL ═══════════════

    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // ═══════════════ MOBILE MENU ═══════════════

    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.querySelector('.nav-links');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });


    // ═══════════════ SCROLL REVEAL ═══════════════

    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));


    // ═══════════════ SKILL BARS ANIMATION ═══════════════

    const skillFills = document.querySelectorAll('.skill-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.getAttribute('data-level');
                entry.target.style.width = level + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillFills.forEach(el => skillObserver.observe(el));


    // ═══════════════ COUNTER ANIMATION ═══════════════

    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(el, target) {
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = Math.floor(current);
        }, 30);
    }


    // ═══════════════ SMOOTH SCROLL ═══════════════

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // ═══════════════ CONTACT FORM ═══════════════

    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = '✅ Sent!';
        btn.style.background = '#2ECC71';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    });

});
