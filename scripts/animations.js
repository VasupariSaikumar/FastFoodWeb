/**
 * Ritsu Scroll Animations
 * Intersection Observer based reveal animations
 */

class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll(
            '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
        );

        if (this.animatedElements.length === 0) return;

        this.init();
    }

    init() {
        // Setup Intersection Observer
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Optionally unobserve after revealing
                    // this.observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe all animated elements
        this.animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    }
}

// Smooth scroll for anchor links
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');

        if (this.links.length === 0) return;

        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Parallax Effect for background elements
class Parallax {
    constructor() {
        this.elements = document.querySelectorAll('.parallax, .story-bg');

        if (this.elements.length === 0) return;

        this.init();
    }

    init() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.onScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    onScroll() {
        const scrollY = window.pageYOffset;

        this.elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const speed = el.dataset.parallaxSpeed || 0.3;

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yPos = (rect.top - window.innerHeight) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
}

// Scroll Progress Indicator
class ScrollProgress {
    constructor() {
        this.createProgressBar();
        this.init();
    }

    createProgressBar() {
        const bar = document.createElement('div');
        bar.className = 'scroll-progress';
        bar.id = 'scrollProgress';
        document.body.appendChild(bar);
    }

    init() {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = winScroll / height;

            document.getElementById('scrollProgress').style.transform = `scaleX(${scrolled})`;
        });
    }
}

// Spice Level Interactive
class SpiceLevels {
    constructor() {
        this.levels = document.querySelectorAll('.spice-levels .level');

        if (this.levels.length === 0) return;

        this.init();
    }

    init() {
        this.levels.forEach(level => {
            level.addEventListener('click', (e) => {
                // Remove active from all
                this.levels.forEach(l => l.classList.remove('active'));
                // Add to clicked
                e.target.classList.add('active');
            });
        });
    }
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimations();
    new SmoothScroll();
    new Parallax();
    new ScrollProgress();
    new SpiceLevels();

    console.log('Ritsu Animations: Initialized');
});
