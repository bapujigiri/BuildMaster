// script.js - Shared JavaScript for Construction Website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ========== NAVIGATION FUNCTIONS ==========

    // Initialize navbar scroll effect
    function initNavbarScroll() {
        const navbar = document.querySelector('.navbar');

        window.addEventListener('scroll', function () {
            if (window.scrollY > 100) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });

        // Initialize navbar state
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        }
    }

    // Set active navigation link based on current page
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');

            // Remove active class from all links
            link.classList.remove('active');

            // Check if this link matches the current page
            if (linkHref === currentPage) {
                link.classList.add('active');
            }

            // Special case for homepage (index.html or root)
            if (currentPage === 'index.html' && (linkHref === 'index.html' || linkHref === './' || linkHref === '/')) {
                link.classList.add('active');
            }
        });
    }

    // ========== SMOOTH SCROLLING ==========

    function initSmoothScrolling() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');

                // Skip if it's just "#"
                if (targetId === '#') return;

                // Handle internal page links
                if (targetId.startsWith('#') && targetId.length > 1) {
                    e.preventDefault();

                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        // Calculate offset for fixed navbar
                        const navbarHeight = document.querySelector('.navbar').offsetHeight;
                        const targetPosition = targetElement.offsetTop - navbarHeight;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // ========== FORM VALIDATION ==========

    function initFormValidation() {
        const forms = document.querySelectorAll('.contact-form');

        forms.forEach(form => {
            // Real-time validation
            const formInputs = form.querySelectorAll('input, select, textarea');

            formInputs.forEach(input => {
                input.addEventListener('input', function () {
                    if (this.classList.contains('is-invalid')) {
                        this.classList.remove('is-invalid');
                    }

                    // Remove validation styling on focus
                    this.addEventListener('focus', function () {
                        if (this.classList.contains('is-invalid')) {
                            this.classList.remove('is-invalid');
                        }
                    });
                });
            });

            // Form submission
            form.addEventListener('submit', function (e) {
                e.preventDefault();

                let isValid = true;
                const requiredFields = form.querySelectorAll('[required]');

                // Validate required fields
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        field.classList.add('is-invalid');
                        isValid = false;
                    }

                    // Email validation
                    if (field.type === 'email' && field.value.trim()) {
                        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailPattern.test(field.value)) {
                            field.classList.add('is-invalid');
                            isValid = false;
                        }
                    }
                });

                if (isValid) {
                    // Form is valid - handle submission
                    handleFormSubmission(form);
                }
            });
        });
    }

    // Handle form submission (simulated for demo)
    function handleFormSubmission(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        // Show loading state
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
        submitButton.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            // Show success message
            const successMessage = form.querySelector('.alert-success') || createSuccessMessage(form);
            successMessage.classList.remove('d-none');

            // Reset form
            form.reset();

            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.add('d-none');
            }, 5000);

            // Log form data to console (for demo)
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            console.log('Form submitted:', data);

        }, 1500);
    }

    // Create success message if it doesn't exist
    function createSuccessMessage(form) {
        const successDiv = document.createElement('div');
        successDiv.className = 'alert alert-success mt-4';
        successDiv.innerHTML = '<i class="fas fa-check-circle me-2"></i> Thank you for your message! We will get back to you soon.';
        successDiv.classList.add('d-none');

        form.appendChild(successDiv);
        return successDiv;
    }

    // ========== PHONE NUMBER FORMATTING ==========

    function initPhoneNumberFormatting() {
        const phoneInputs = document.querySelectorAll('input[type="tel"]');

        phoneInputs.forEach(input => {
            input.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');

                if (value.length > 0) {
                    value = '(' + value;

                    if (value.length > 4) {
                        value = value.slice(0, 4) + ') ' + value.slice(4);
                    }

                    if (value.length > 9) {
                        value = value.slice(0, 9) + '-' + value.slice(9);
                    }

                    if (value.length > 14) {
                        value = value.slice(0, 14);
                    }
                }

                e.target.value = value;
            });
        });
    }

    // ========== CAROUSEL AUTOPLAY ==========

    function initCarouselAutoplay() {
        const carousels = document.querySelectorAll('.carousel');

        carousels.forEach(carousel => {
            // Initialize Bootstrap carousel with autoplay
            const carouselInstance = new bootstrap.Carousel(carousel, {
                interval: 5000,
                wrap: true
            });

            // Pause on hover
            carousel.addEventListener('mouseenter', function () {
                carouselInstance.pause();
            });

            carousel.addEventListener('mouseleave', function () {
                carouselInstance.cycle();
            });
        });
    }

    // ========== COUNTER ANIMATION ==========

    function initCounterAnimation() {
        const counters = document.querySelectorAll('.counter');

        if (counters.length > 0) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            counters.forEach(counter => {
                observer.observe(counter);
            });
        }
    }

    function animateCounter(counterElement) {
        const target = parseInt(counterElement.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += increment;

            if (current >= target) {
                counterElement.textContent = target + (counterElement.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                counterElement.textContent = Math.floor(current) + (counterElement.textContent.includes('+') ? '+' : '');
            }
        }, 16);
    }

    // ========== LAZY LOADING IMAGES ==========

    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.getAttribute('data-src');

                        if (src) {
                            img.src = src;
                            img.removeAttribute('data-src');
                        }

                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // ========== BACK TO TOP BUTTON ==========

    function initBackToTopButton() {
        // Create button if it doesn't exist
        let backToTopBtn = document.getElementById('back-to-top');

        if (!backToTopBtn) {
            backToTopBtn = document.createElement('button');
            backToTopBtn.id = 'back-to-top';
            backToTopBtn.className = 'btn btn-primary';
            backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
            backToTopBtn.title = 'Back to top';
            document.body.appendChild(backToTopBtn);

            // Add styles
            const style = document.createElement('style');
            style.textContent = `
                #back-to-top {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    display: none;
                    z-index: 999;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                }
                
                #back-to-top.show {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            `;
            document.head.appendChild(style);
        }

        // Show/hide button on scroll
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        // Scroll to top on click
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========== MOBILE MENU ENHANCEMENT ==========

    function initMobileMenu() {
        const navbarToggler = document.querySelector('.navbar-toggler');

        if (navbarToggler) {
            // Close mobile menu when clicking on a link
            const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
            const navbarCollapse = document.querySelector('.navbar-collapse');

            navLinks.forEach(link => {
                link.addEventListener('click', function () {
                    if (window.innerWidth < 992) { // Bootstrap lg breakpoint
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                            toggle: false
                        });
                        bsCollapse.hide();
                    }
                });
            });
        }
    }

    // ========== INITIALIZE ALL FUNCTIONS ==========

    // Initialize all features
    initNavbarScroll();
    setActiveNavLink();
    initSmoothScrolling();
    initFormValidation();
    initPhoneNumberFormatting();
    initCounterAnimation();
    initLazyLoading();
    initBackToTopButton();
    initMobileMenu();

    // Initialize carousel if present
    if (document.querySelector('.carousel')) {
        initCarouselAutoplay();
    }

    // ========== UTILITY FUNCTIONS ==========

    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle function for performance
    function throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Format date
    function formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // ========== EXPOSE FUNCTIONS TO GLOBAL SCOPE (optional) ==========

    // Expose utility functions if needed
    window.BuildMasterUtils = {
        formatDate,
        debounce,
        throttle,
        setActiveNavLink
    };

});

// ========== GLOBAL ERROR HANDLING ==========

window.addEventListener('error', function (e) {
    console.error('Global error caught:', e.error);
    // You could send this to an error tracking service
});

window.addEventListener('unhandledrejection', function (e) {
    console.error('Unhandled promise rejection:', e.reason);
});