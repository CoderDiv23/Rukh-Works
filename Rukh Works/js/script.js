// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Show preloader on page load
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '1';
        
        // Hide preloader when page is fully loaded
        window.addEventListener('load', function() {
            preloader.classList.add('hidden');
            
            // Remove preloader from DOM after transition
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        });
    }
    
    // Initialize animations on page load
    initScrollAnimations();
    
    // Smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Initialize progress bars
    initProgressBars();
    
    // Navbar scroll effect
    initNavbarScrollEffect();
});

// Initialize scroll animations
function initScrollAnimations() {
    // Get all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.animate-fade-in, .animate-slide-up, .animate-slide-in-left, .animate-slide-in-right, .animate-zoom-in, ' +
        '.section-title, .service-card, .portfolio-item, .footer, #backToTop, #preloader, ' +
        '.about-section .container > .row > div:first-child, ' +
        '.about-section .container > .row > div:last-child, ' +
        '.contact-section .container > .row > div:first-child, ' +
        '.contact-section .container > .row > div:last-child, ' +
        '.hero-section .container > *'
    );
    
    // Create an intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the computed styles of the element
                const styles = window.getComputedStyle(entry.target);
                const animationDelay = styles.animationDelay || '0s';
                const delay = parseFloat(animationDelay) * 1000;
                
                // Set a timeout to trigger the animation based on its delay
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = '';
                }, delay);
                
                // Stop observing this element
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe each animated element
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize smooth scrolling
function initSmoothScrolling() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Get the target section ID
            const targetId = this.getAttribute('href');
            
            // If it's a navigation link to a section
            if (targetId.startsWith('#')) {
                e.preventDefault();
                
                // Get the target section
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Scroll to the target section with smooth behavior
                    window.scrollTo({
                        top: targetSection.offsetTop - 70, // Adjust for fixed navbar
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Initialize progress bars
function initProgressBars() {
    // Get all progress bars
    const progressBars = document.querySelectorAll('.progress-bar');
    
    // Create an intersection observer for progress bars
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the width from the style attribute
                const width = entry.target.style.width;
                
                // Reset and animate the progress bar
                entry.target.style.width = '0';
                entry.target.style.opacity = '1';
                
                // Animate to the target width
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 300);
                
                // Stop observing this element
                progressObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe each progress bar
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Navbar scroll effect
function initNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// Portfolio item hover effect enhancement
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Service card hover effect enhancement
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Social link hover effect enhancement
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Form validation
function validateForm(form) {
    let isValid = true;
    
    // Validate name
    const nameInput = form.querySelector('input[type="text"]');
    if (!nameInput.value.trim()) {
        showError(nameInput, 'Please enter your name');
        isValid = false;
    } else {
        showSuccess(nameInput);
    }
    
    // Validate email
    const emailInput = form.querySelector('input[type="email"]');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    } else {
        showSuccess(emailInput);
    }
    
    // Validate subject (optional but if filled, should be valid)
    const subjectInput = form.querySelectorAll('input[type="text"]')[1];
    if (subjectInput.value && subjectInput.value.length < 3) {
        showError(subjectInput, 'Subject should be at least 3 characters');
        isValid = false;
    } else {
        showSuccess(subjectInput);
    }
    
    // Validate message
    const messageInput = form.querySelector('textarea');
    if (!messageInput.value.trim()) {
        showError(messageInput, 'Please enter your message');
        isValid = false;
    } else if (messageInput.value.length < 10) {
        showError(messageInput, 'Message should be at least 10 characters');
        isValid = false;
    } else {
        showSuccess(messageInput);
    }
    
    return isValid;
}

function showError(input, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    const errorMessage = input.nextElementSibling;
    if (errorMessage && errorMessage.classList.contains('error-message')) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }
}

function showSuccess(input) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    const errorMessage = input.nextElementSibling;
    if (errorMessage && errorMessage.classList.contains('error-message')) {
        errorMessage.style.display = 'none';
    }
}

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    // Add input event listeners for real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                if (this.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (emailRegex.test(this.value)) {
                        showSuccess(this);
                    }
                } else if (this.type === 'text' || this.tagName === 'TEXTAREA') {
                    if (this.value.trim() !== '') {
                        if (this.tagName === 'TEXTAREA' && this.value.length < 10) {
                            // Do nothing, still invalid
                        } else {
                            showSuccess(this);
                        }
                    }
                }
            }
        });
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateForm(this)) {
            return;
        }
        
        // Back to Top Button
        document.addEventListener('DOMContentLoaded', function() {
            const backToTopButton = document.getElementById('backToTop');
            
            if (backToTopButton) {
                // Show/hide button based on scroll position
                window.addEventListener('scroll', function() {
                    if (window.pageYOffset > 300) {
                        backToTopButton.classList.add('show');
                        backToTopButton.style.opacity = '1';
                    } else {
                        backToTopButton.classList.remove('show');
                    }
                });
                
                // Scroll to top when button is clicked
                backToTopButton.addEventListener('click', function() {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                });
            }
        });
        
        // Get form data
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1].value;
        const message = this.querySelector('textarea').value;
        
        // Create mailto link with form data
        const subjectEncoded = encodeURIComponent(subject || `Message from ${name}`);
        const bodyEncoded = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:rukhworks@outlook.com?subject=${subjectEncoded}&body=${bodyEncoded}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        
    });
}