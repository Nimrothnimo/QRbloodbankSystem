// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });

    // Initialize authentication system
    initializeAuth();

    // Floating drops animation enhancement
    const drops = document.querySelectorAll('.drop');
    drops.forEach((drop, index) => {
        drop.style.animationDelay = `${index * 0.5}s`;
    });

    // Mobile menu toggle functionality
    createMobileMenu();
    
    // Button click animations
    addButtonAnimations();
    
    // Scroll effects
    addScrollEffects();
    
    // Floating action button functionality
    setupFloatingActionButton();
});

// Authentication System
function initializeAuth() {
    setupUserTypeSelectors();
    setupFormValidation();
    setupPasswordToggle();
}

// Modal Functions
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    showLogin();
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showLogin() {
    hideAllForms();
    document.getElementById('loginForm').classList.add('active');
}

function showSignup() {
    hideAllForms();
    document.getElementById('signupForm').classList.add('active');
}

function showForgotPassword() {
    hideAllForms();
    document.getElementById('forgotForm').classList.add('active');
}

function hideAllForms() {
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => form.classList.remove('active'));
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        closeLoginModal();
    }
}

// User Type Selector
function setupUserTypeSelectors() {
    const userTypeButtons = document.querySelectorAll('.user-type-btn');
    
    userTypeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from siblings
            const siblings = this.parentNode.querySelectorAll('.user-type-btn');
            siblings.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show/hide relevant fields based on user type
            const userType = this.dataset.type;
            updateFormFields(userType);
        });
    });
}

function updateFormFields(userType) {
    const bloodGroupSection = document.getElementById('bloodGroupSection');
    const licenseSection = document.getElementById('licenseSection');
    const employeeIdSection = document.getElementById('employeeIdSection');
    
    // Reset all sections
    if (bloodGroupSection) bloodGroupSection.style.display = 'block';
    if (licenseSection) licenseSection.style.display = 'none';
    if (employeeIdSection) employeeIdSection.style.display = 'none';
    
    // Show relevant fields based on user type
    switch(userType) {
        case 'donor':
            if (bloodGroupSection) bloodGroupSection.style.display = 'block';
            break;
        case 'doctor':
            if (bloodGroupSection) bloodGroupSection.style.display = 'none';
            if (licenseSection) licenseSection.style.display = 'block';
            break;
        case 'staff':
            if (bloodGroupSection) bloodGroupSection.style.display = 'none';
            if (employeeIdSection) employeeIdSection.style.display = 'block';
            break;
    }
}

// Password Toggle
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.parentNode.querySelector('.toggle-password');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🙈';
    } else {
        input.type = 'password';
        toggle.textContent = '👁️';
    }
}

function setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentNode.querySelector('input');
            togglePassword(input.id);
        });
    });
}

// Form Validation and Submission
function setupFormValidation() {
    // Login Form
    const loginForm = document.querySelector('.login-form-fields');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Signup Form
    const signupForm = document.querySelector('.signup-form-fields');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    // Forgot Password Form
    const forgotForm = document.querySelector('.forgot-form-fields');
    if (forgotForm) {
        forgotForm.addEventListener('submit', handleForgotPassword);
    }
    
    // Real-time validation
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    const fieldName = field.id;
    
    // Remove existing error styling
    clearFieldError(event);
    
    // Validation rules
    let isValid = true;
    let errorMessage = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
    } else if (field.type === 'tel' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
    } else if (fieldName === 'confirmPassword') {
        const password = document.getElementById('signupPassword').value;
        if (value && value !== password) {
            isValid = false;
            errorMessage = 'Passwords do not match';
        }
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function clearFieldError(event) {
    const field = event.target;
    field.style.borderColor = '#e2e8f0';
    field.style.boxShadow = 'none';
    
    // Remove error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

function showFieldError(field, message) {
    field.style.borderColor = '#e53e3e';
    field.style.boxShadow = '0 0 5px rgba(229, 62// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });

    // Floating drops animation enhancement
    const drops = document.querySelectorAll('.drop');
    drops.forEach((drop, index) => {
        drop.style.animationDelay = `${index * 0.5}s`;
    });

    // Mobile menu toggle functionality
    createMobileMenu();
    
    // Button click animations
    addButtonAnimations();
    
    // Scroll effects
    addScrollEffects();
    
    // Floating action button functionality
    setupFloatingActionButton();
});

// Create mobile menu
function createMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    const navMenu = document.querySelector('.nav-menu');
    
    // Create mobile menu button
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.classList.add('mobile-menu-btn');
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.style.display = 'none';
    mobileMenuBtn.style.background = 'none';
    mobileMenuBtn.style.border = 'none';
    mobileMenuBtn.style.fontSize = '1.5rem';
    mobileMenuBtn.style.cursor = 'pointer';
    mobileMenuBtn.style.color = '#e53e3e';
    
    navContainer.insertBefore(mobileMenuBtn, navMenu);
    
    // Mobile menu functionality
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('mobile-active');
        this.innerHTML = navMenu.classList.contains('mobile-active') ? '✕' : '☰';
    });
    
    // Show/hide mobile menu button based on screen size
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            mobileMenuBtn.style.display = 'block';
            navMenu.style.display = navMenu.classList.contains('mobile-active') ? 'flex' : 'none';
        } else {
            mobileMenuBtn.style.display = 'none';
            navMenu.style.display = 'flex';
            navMenu.classList.remove('mobile-active');
        }
    }
    
    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
}

// Add button animations
function addButtonAnimations() {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.position = 'absolute';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Add scroll effects
function addScrollEffects() {
    const navbar = document.querySelector('.navbar');
    const heroElements = document.querySelectorAll('.hero-title, .hero-description, .hero-buttons');
    
    // Navbar background opacity on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Initialize hero elements for animation
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s ease ${index * 0.2}s`;
        observer.observe(element);
    });
}

// Setup floating action button
function setupFloatingActionButton() {
    const fab = document.querySelector('.floating-action-btn');
    
    fab.addEventListener('click', function() {
        // Scroll to top functionality
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Add click animation
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Show/hide FAB based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            fab.style.opacity = '1';
            fab.style.transform = 'scale(1)';
        } else {
            fab.style.opacity = '0.7';
            fab.style.transform = 'scale(0.8)';
        }
    });
}

// Add some interactive elements
function addInteractiveElements() {
    const bloodBag = document.querySelector('.blood-bag');
    const heartIcon = document.querySelector('.heart-icon');
    
    // Blood bag hover effect
    bloodBag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotate(2deg)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    bloodBag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
    
    // Heart icon click effect
    heartIcon.addEventListener('click', function() {
        this.style.transform = 'scale(1.5)';
        this.style.color = '#ff69b4';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            this.style.color = '';
        }, 300);
    });
}

// Form validation for future forms
function setupFormValidation() {
    // This can be expanded when forms are added to other pages
    const inputs = document.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#e53e3e';
                this.style.boxShadow = '0 0 5px rgba(229, 62, 62, 0.3)';
            } else {
                this.style.borderColor = '#e2e8f0';
                this.style.boxShadow = 'none';
            }
        });
    });
}

// Blood drop animation enhancement
function enhanceBloodDrops() {
    const dropsContainer = document.querySelector('.floating-drops');
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            createFloatingDrop(dropsContainer);
        }
    }, 3000);
}

function createFloatingDrop(container) {
    const drop = document.createElement('div');
    drop.classList.add('drop', 'dynamic-drop');
    drop.style.position = 'absolute';
    drop.style.top = Math.random() * 80 + '%';
    drop.style.left = Math.random() * 80 + '%';
    drop.style.opacity = '0';
    drop.style.animation = 'fadeInOut 4s ease-in-out';
    
    container.appendChild(drop);
    
    setTimeout(() => {
        drop.remove();
    }, 4000);
}

// Add fadeInOut animation
const dynamicStyle = document.createElement('style');
dynamicStyle.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: rotate(45deg) translateY(20px); }
        50% { opacity: 1; transform: rotate(45deg) translateY(0px); }
        100% { opacity: 0; transform: rotate(45deg) translateY(-20px); }
    }
`;
document.head.appendChild(dynamicStyle);

// Initialize additional features
addInteractiveElements();
setupFormValidation();
enhanceBloodDrops();

// Console welcome message
console.log('🩸 Smart QR Blood Bank System - Ready to Save Lives! ❤️');