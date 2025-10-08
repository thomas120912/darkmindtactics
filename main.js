// ========================================
// MANIPULATION MASTERY - INTERACTIVE JAVASCRIPT
// Premium Landing Page Functionality
// ========================================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    initializeAOS();
    initializeNavigation();
    initializeScrollEffects();
    initializeFAQ();
    initializeCountdown();
    initializeSmoothScrolling();
    initializeFormHandlers();
    initializeAnalytics();
    initializePerformanceOptimizations();
}

// Initialize AOS (Animate On Scroll) library
function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100,
            delay: 0
        });
    }
}

// Navigation functionality
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    function handleNavbarScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Mobile menu toggle
    function toggleMobileMenu() {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        
        if (navMenu.classList.contains('active')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    }

    // Close mobile menu when clicking on a link
    function closeMobileMenu() {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.className = 'fas fa-bars';
    }

    // Event listeners
    window.addEventListener('scroll', throttle(handleNavbarScroll, 16));
    navToggle.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

// Scroll effects and animations
function initializeScrollEffects() {
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    
    function elementInView(el, dividend = 1) {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    }

    function displayScrollElement(element) {
        element.classList.add('revealed');
    }

    function hideScrollElement(element) {
        element.classList.remove('revealed');
    }

    function handleScrollAnimation() {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    }

    // Initialize scroll animations
    window.addEventListener('scroll', throttle(handleScrollAnimation, 16));
    handleScrollAnimation(); // Check initial state
}

// FAQ accordion functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
            
            // Analytics tracking
            trackEvent('FAQ', 'toggle', question.textContent.trim());
        });
    });
}

// Countdown timer functionality
function initializeCountdown() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    if (!hoursElement || !minutesElement || !secondsElement) return;

    // Set end time (24 hours from now)
    const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);

    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = endTime - now;

        if (timeLeft > 0) {
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Timer expired, restart with new 24-hour cycle
            const newEndTime = new Date().getTime() + (24 * 60 * 60 * 1000);
            localStorage.setItem('countdownEndTime', newEndTime);
        }
    }

    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.getBoundingClientRect().top + window.pageYOffset - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Track navigation clicks
                trackEvent('Navigation', 'click', targetId);
            }
        });
    });
}

// Form handlers and purchase functionality
function initializeFormHandlers() {
    // Purchase button functionality
    const purchaseButtons = document.querySelectorAll('[onclick="purchaseBook()"]');
    
    purchaseButtons.forEach(button => {
        // Remove inline onclick and add proper event listener
        button.removeAttribute('onclick');
        button.addEventListener('click', handlePurchase);
    });
}

// Purchase handler
function handlePurchase(e) {
    e.preventDefault();
    
    const button = e.currentTarget;
    const originalText = button.innerHTML;
    
    // Show loading state
    button.classList.add('loading');
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    // Track purchase attempt
    trackEvent('Purchase', 'attempt', 'Manipulation Mastery');
    
    // Simulate purchase process (replace with actual payment integration)
    setTimeout(() => {
        // Show success message
        showNotification('Redirecting to secure checkout...', 'success');
        
        // Reset button after delay
        setTimeout(() => {
            button.classList.remove('loading');
            button.innerHTML = originalText;
            button.disabled = false;
        }, 3000);
        
        // Here you would redirect to actual payment processor
        // window.location.href = 'https://your-payment-processor.com/checkout';
        
    }, 2000);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#22C55E' : type === 'error' ? '#DC2626' : '#6B46C1',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        zIndex: '10000',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'error':
            return 'fa-exclamation-circle';
        case 'warning':
            return 'fa-exclamation-triangle';
        default:
            return 'fa-info-circle';
    }
}

// Analytics tracking
function initializeAnalytics() {
    // Track page load
    trackEvent('Page', 'load', 'Landing Page');
    
    // Track scroll depth
    let maxScrollDepth = 0;
    const scrollDepthMarkers = [25, 50, 75, 90, 100];
    
    function trackScrollDepth() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        if (scrollPercent > maxScrollDepth) {
            maxScrollDepth = scrollPercent;
            
            // Track scroll milestones
            scrollDepthMarkers.forEach(marker => {
                if (scrollPercent >= marker && maxScrollDepth < marker + 5) {
                    trackEvent('Scroll Depth', marker + '%', 'Landing Page');
                }
            });
        }
    }
    
    window.addEventListener('scroll', throttle(trackScrollDepth, 500));
    
    // Track time on page
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', () => {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('Engagement', 'time_on_page', timeOnPage);
    });
    
    // Track CTA clicks
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            const section = button.closest('section')?.id || 'unknown';
            trackEvent('CTA', 'click', section);
        });
    });
}

// Generic event tracking function
function trackEvent(category, action, label = '') {
    // Google Analytics 4 tracking (if available)
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            value: 1
        });
    }
    
    // Facebook Pixel tracking (if available)
    if (typeof fbq !== 'undefined') {
        fbq('track', 'ViewContent', {
            content_category: category,
            content_name: action
        });
    }
    
    // Console log for debugging
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Performance optimizations
function initializePerformanceOptimizations() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
    
    // Preload critical resources
    preloadCriticalResources();
    
    // Optimize animations for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01ms');
    }
}

// Preload critical resources
function preloadCriticalResources() {
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;900&family=Inter:wght@300;400;500;600;700&display=swap',
        'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css'
    ];
    
    criticalResources.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
    });
}

// Utility function: Throttle
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Utility function: Debounce
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Local storage helpers
function setStorageItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn('localStorage not available:', error);
    }
}

function getStorageItem(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.warn('localStorage not available:', error);
        return null;
    }
}

// Device detection
function isMobile() {
    return window.innerWidth <= 768;
}

function isTablet() {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
}

function isDesktop() {
    return window.innerWidth > 1024;
}

// Social sharing functionality (if needed in future)
function shareOnSocial(platform, url = window.location.href, text = 'Check out Manipulation Mastery') {
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(text);
    
    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        whatsapp: `https://wa.me/?text=${encodedText} ${encodedUrl}`
    };
    
    if (shareUrls[platform]) {
        window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        trackEvent('Social Share', platform, url);
    }
}

// Error handling
window.addEventListener('error', (e) => {
    trackEvent('JavaScript Error', e.message, e.filename + ':' + e.lineno);
});

// Page visibility API for engagement tracking
let visibilityStartTime = Date.now();

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        const visibleTime = Date.now() - visibilityStartTime;
        trackEvent('Engagement', 'page_visible_time', Math.round(visibleTime / 1000));
    } else {
        visibilityStartTime = Date.now();
    }
});

// Export functions for global access (if needed)
window.ManipulationMasteryApp = {
    trackEvent,
    showNotification,
    handlePurchase,
    shareOnSocial,
    isMobile,
    isTablet,
    isDesktop
};

// Development helpers (remove in production)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🧠 Manipulation Mastery Landing Page Loaded');
    console.log('📊 Analytics tracking enabled');
    console.log('🎨 Dark Psychology theme activated');
    console.log('⚡ Performance optimizations active');
}

// Service Worker registration (for PWA functionality if needed)
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Keyboard navigation improvements
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu?.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    }
    
    // Enter key activates buttons
    if (e.key === 'Enter' && e.target.classList.contains('btn')) {
        e.target.click();
    }
});

// Initialize page load performance tracking
window.addEventListener('load', () => {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    trackEvent('Performance', 'page_load_time', Math.round(loadTime / 1000));
});

// Expose purchase function globally for backward compatibility
window.purchaseBook = function() {
    const event = new Event('click');
    const purchaseButton = document.querySelector('.btn-primary');
    if (purchaseButton) {
        purchaseButton.dispatchEvent(event);
    }
};
