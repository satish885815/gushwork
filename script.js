/**
 * Gushwork - CNC Manufacturing Solutions
 * Interactive Web Page with Sticky Header
 * Author: Development Team
 * Date: 2026
 */

// ================================
// STATE MANAGEMENT
// ================================

const state = {
    stickyHeaderVisible: false
};

// ================================
// DOM ELEMENTS
// ================================

const DOM = {
    stickyHeader: document.querySelector('.sticky-header'),
    mainNav: document.querySelector('.main-nav'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navMenu: document.querySelector('.nav-menu'),
    navLinks: document.querySelectorAll('.nav-link'),
    newsletterForm: document.getElementById('newsletterForm')
};

// ================================
// STICKY HEADER FUNCTIONALITY
// ================================

/**
 * Initialize sticky header scroll detection
 */
function initStickyHeader() {
    const trigger = DOM.mainNav.offsetTop;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const shouldShow = scrollTop > trigger;

        if (shouldShow && !state.stickyHeaderVisible) {
            DOM.stickyHeader.classList.add('active');
            state.stickyHeaderVisible = true;
        } else if (!shouldShow && state.stickyHeaderVisible) {
            DOM.stickyHeader.classList.remove('active');
            state.stickyHeaderVisible = false;
        }
    }, { passive: true });
}

// ================================
// MOBILE MENU FUNCTIONALITY
// ================================

/**
 * Initialize mobile menu toggle
 */
function initMobileMenu() {
    DOM.mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close menu when a link is clicked
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!DOM.mobileMenuBtn.contains(e.target) && !DOM.navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
}

/**
 * Toggle mobile menu visibility
 */
function toggleMobileMenu() {
    if (DOM.navMenu.classList.contains('active')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

/**
 * Open mobile menu
 */
function openMobileMenu() {
    DOM.navMenu.classList.add('active');
    DOM.mobileMenuBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    DOM.navMenu.classList.remove('active');
    DOM.mobileMenuBtn.classList.remove('active');
    document.body.style.overflow = '';
}

// ================================
// FORM HANDLING
// ================================

/**
 * Initialize newsletter form submission
 */
function initNewsletterForm() {
    if (!DOM.newsletterForm) return;

    DOM.newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = DOM.newsletterForm.querySelector('input[type="email"]').value;

        if (!isValidEmail(email)) {
            showNotification('error', 'Please enter a valid email address');
            return;
        }

        const submitBtn = DOM.newsletterForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            showNotification('success', 'Thank you for subscribing!');
            DOM.newsletterForm.reset();
        } catch (error) {
            showNotification('error', 'Subscription failed. Please try again.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification message
 * @param {string} type - Notification type ('success' or 'error')
 * @param {string} message - Notification message
 */
function showNotification(type, message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    notification.textContent = message;

    // Add styles dynamically
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-in-out;
        font-weight: 500;
        max-width: 90%;
    `;

    document.body.appendChild(notification);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// ================================
// SMOOTH SCROLLING & ANCHOR LINKS
// ================================

/**
 * Initialize smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const headerHeight = DOM.stickyHeader.offsetHeight + DOM.mainNav.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// ================================
// INTERSECTION OBSERVER (Lazy Loading)
// ================================

/**
 * Initialize intersection observer for animations on scroll
 */
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe cards and other elements
    document.querySelectorAll('.feature-card, .gallery-card, .pricing-card, .faq-item, .resource-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-in-out';
        observer.observe(el);
    });
}

// ================================
// CSS ANIMATIONS
// ================================

/**
 * Add animation keyframes dynamically
 */
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }

        .nav-menu.active {
            display: flex !important;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background-color: white;
            flex-direction: column;
            padding: 80px 24px 24px;
            z-index: 997;
            overflow-y: auto;
        }

        .nav-menu.active .nav-link {
            padding: 12px 0;
            border-bottom: 1px solid #e5e7eb;
        }
    `;
    document.head.appendChild(style);
}

// ================================
// INITIALIZATION
// ================================

/**
 * Initialize all functionality when DOM is ready
 */
function init() {
    // Add animation styles
    addAnimationStyles();

    // Initialize features
    initStickyHeader();
    initMobileMenu();
    initNewsletterForm();
    initSmoothScroll();
    initIntersectionObserver();

    // Log initialization
    console.log('✓ Gushwork website initialized successfully');
}

// ================================
// EVENT LISTENERS FOR OPTIMIZATION
// ================================

// Handle visibility change (pause animations when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations
    } else {
        // Resume animations
    }
});

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ================================
// EXPORT FOR TESTING (if needed)
// ================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleMobileMenu,
        openMobileMenu,
        closeMobileMenu,
        isValidEmail,
        showNotification
    };
}
