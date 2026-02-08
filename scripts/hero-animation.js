/**
 * Ritsu Hero Animation Engine
 * Scroll-driven frame-by-frame animation using canvas
 */

class HeroAnimation {
    constructor() {
        this.canvas = document.getElementById('heroCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.frameCount = 192;
        this.frames = [];
        this.loadedCount = 0;
        this.currentFrame = 0;
        this.isLoading = true;
        this.scrollHeight = 0;

        // Create loading overlay
        this.createLoadingOverlay();

        // Initialize
        this.init();
    }

    createLoadingOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'hero-loading';
        overlay.id = 'heroLoading';
        overlay.innerHTML = `
            <div class="loader"></div>
            <p class="loader-text">Loading Experience</p>
            <p class="loader-progress" id="loadProgress">0%</p>
        `;
        document.body.appendChild(overlay);
    }

    init() {
        // Set canvas size
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Preload all frames
        this.preloadFrames();
    }

    resizeCanvas() {
        const container = this.canvas.parentElement;
        const dpr = window.devicePixelRatio || 1;

        this.canvas.width = container.offsetWidth * dpr;
        this.canvas.height = container.offsetHeight * dpr;
        this.canvas.style.width = container.offsetWidth + 'px';
        this.canvas.style.height = container.offsetHeight + 'px';

        this.ctx.scale(dpr, dpr);

        // Redraw current frame after resize
        if (this.frames[this.currentFrame]) {
            this.drawFrame(this.currentFrame);
        }
    }

    preloadFrames() {
        const progressEl = document.getElementById('loadProgress');

        for (let i = 0; i < this.frameCount; i++) {
            const img = new Image();
            const frameNum = String(i).padStart(3, '0');

            // Try 042 first, then 041 on error
            img.src = `frames/frame_${frameNum}_delay-0.042s.jpg`;

            img.onload = () => {
                this.loadedCount++;
                const progress = Math.round((this.loadedCount / this.frameCount) * 100);
                progressEl.textContent = `${progress}%`;

                if (this.loadedCount === this.frameCount) {
                    this.onLoadComplete();
                }
            };

            img.onerror = () => {
                // Try alternative delay pattern
                const altImg = new Image();
                altImg.src = `frames/frame_${frameNum}_delay-0.041s.jpg`;
                altImg.onload = () => {
                    this.frames[i] = altImg;
                    this.loadedCount++;
                    const progress = Math.round((this.loadedCount / this.frameCount) * 100);
                    progressEl.textContent = `${progress}%`;
                    if (this.loadedCount === this.frameCount) {
                        this.onLoadComplete();
                    }
                };
                altImg.onerror = () => {
                    console.warn(`Failed to load frame ${i}`);
                    this.loadedCount++;
                    if (this.loadedCount === this.frameCount) {
                        this.onLoadComplete();
                    }
                };
            };

            this.frames[i] = img;
        }
    }

    onLoadComplete() {
        this.isLoading = false;

        // Hide loading overlay
        const overlay = document.getElementById('heroLoading');
        overlay.classList.add('hidden');
        setTimeout(() => overlay.remove(), 500);

        // Draw first frame
        this.drawFrame(0);

        // Setup scroll listener
        this.setupScrollListener();

        console.log('Ritsu Hero Animation: All frames loaded');
    }

    setupScrollListener() {
        const hero = document.getElementById('hero');
        const heroSpacer = document.querySelector('.hero-spacer');

        // Calculate scroll distance for animation
        this.scrollHeight = heroSpacer.offsetHeight;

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

        // Initial scroll check
        this.onScroll();
    }

    onScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const hero = document.getElementById('hero');
        const heroRect = hero.getBoundingClientRect();

        // Calculate scroll progress through hero section
        // Animation starts when hero top hits viewport top
        // Animation ends when hero spacer is fully scrolled
        const heroTop = hero.offsetTop;
        const scrollProgress = (scrollTop - heroTop) / this.scrollHeight;

        // Clamp progress between 0 and 1
        const progress = Math.max(0, Math.min(1, scrollProgress));

        // Map progress to frame index with easing
        const easedProgress = this.easeInOutCubic(progress);
        const frameIndex = Math.floor(easedProgress * (this.frameCount - 1));

        // Only redraw if frame changed
        if (frameIndex !== this.currentFrame) {
            this.currentFrame = frameIndex;
            this.drawFrame(frameIndex);
        }

        // Update overlay visibility based on scroll
        this.updateOverlay(progress);
    }

    easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    drawFrame(index) {
        const img = this.frames[index];
        if (!img || !img.complete) return;

        const container = this.canvas.parentElement;
        const containerWidth = container.offsetWidth;
        const containerHeight = container.offsetHeight;

        // Clear canvas
        this.ctx.clearRect(0, 0, containerWidth, containerHeight);

        // Calculate dimensions for cover fit
        const imgRatio = img.width / img.height;
        const containerRatio = containerWidth / containerHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > containerRatio) {
            // Image is wider - fit by height
            drawHeight = containerHeight;
            drawWidth = drawHeight * imgRatio;
            offsetX = (containerWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Image is taller - fit by width
            drawWidth = containerWidth;
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (containerHeight - drawHeight) / 2;
        }

        // Draw image
        this.ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    updateOverlay(progress) {
        const overlay = document.querySelector('.hero-overlay');
        if (overlay) {
            // Fade out overlay as user scrolls
            overlay.style.opacity = Math.max(0, 1 - progress * 2);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on a page with the hero canvas
    if (document.getElementById('heroCanvas')) {
        new HeroAnimation();
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});
