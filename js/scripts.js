document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('top');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const copyButtons = Array.from(document.querySelectorAll('[data-copy]'));
    const toast = document.getElementById('toast');

    // Sticky header elevation on scroll
    const updateHeaderState = () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 16);
    };
    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();

    // Mobile drawer toggle
    if (menuToggle && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        };

        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navAnchors.forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });
    }

    // Active section highlight in navbar
    const sections = navAnchors
        .map((anchor) => document.querySelector(anchor.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = `#${entry.target.id}`;
                    navAnchors.forEach((a) => {
                        a.classList.toggle('active', a.getAttribute('href') === id);
                    });
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );
        sections.forEach((section) => sectionObserver.observe(section));
    }

    // Project category filters
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter || 'all';

            filterButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-selected', String(active));
            });

            projectCards.forEach((card) => {
                const categories = (card.dataset.category || '').split(/\s+/);
                const visible = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !visible);
                if (visible) {
                    card.classList.add('visible');
                }
            });
        });
    });

    // Copy to clipboard with toast feedback
    let toastTimer;
    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2200);
    };

    copyButtons.forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied "${value}" to clipboard`);
            } catch {
                showToast(value);
            }
        });
    });

    // Scroll reveal animations
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('visible'));
    }
});
