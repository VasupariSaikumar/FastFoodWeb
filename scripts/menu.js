/**
 * Ritsu Menu Tabs
 * Interactive category switching for the menu section
 */

class MenuTabs {
    constructor() {
        this.tabs = document.querySelectorAll('.menu-tab');
        this.categories = document.querySelectorAll('.menu-category');

        if (this.tabs.length === 0) return;

        this.init();
    }

    init() {
        this.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e));
        });
    }

    switchTab(e) {
        const targetCategory = e.target.dataset.category;

        // Update active tab
        this.tabs.forEach(tab => {
            tab.classList.remove('active');
        });
        e.target.classList.add('active');

        // Switch category with animation
        this.categories.forEach(category => {
            if (category.id === targetCategory) {
                category.classList.add('active');
                // Re-trigger reveal animations for cards
                this.animateCards(category);
            } else {
                category.classList.remove('active');
            }
        });
    }

    animateCards(category) {
        const cards = category.querySelectorAll('.menu-card');
        cards.forEach((card, index) => {
            card.classList.remove('revealed');
            setTimeout(() => {
                card.classList.add('revealed');
            }, index * 100);
        });
    }
}

// Mobile Navigation Toggle
class MobileNav {
    constructor() {
        this.toggle = document.getElementById('navToggle');
        this.menu = document.querySelector('.nav-menu');

        if (!this.toggle || !this.menu) return;

        this.isOpen = false;
        this.init();
    }

    init() {
        this.toggle.addEventListener('click', () => this.toggleMenu());

        // Close menu when clicking a link
        this.menu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }

    toggleMenu() {
        this.isOpen = !this.isOpen;
        this.toggle.classList.toggle('active', this.isOpen);
        this.menu.classList.toggle('active', this.isOpen);
        document.body.classList.toggle('menu-open', this.isOpen);
    }

    closeMenu() {
        this.isOpen = false;
        this.toggle.classList.remove('active');
        this.menu.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new MenuTabs();
    new MobileNav();
});
