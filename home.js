/* ===== NAVIGATION AND MENU FUNCTIONALITY ===== */

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Close mobile menu if open
            const navLinks = document.getElementById('navLinks');
            const menuToggle = document.querySelector('.menu-toggle');
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            
            // Smooth scroll to target
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ===== HEADER SCROLL EFFECTS ===== */

let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }

    lastScrollTop = scrollTop;
});

/* ===== MOBILE MENU FUNCTIONALITY ===== */

function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const menuToggle = document.querySelector('.menu-toggle');
    
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

document.addEventListener('click', (e) => {
    const nav = document.querySelector('nav');
    const navLinks = document.getElementById('navLinks');
    
    if (!nav.contains(e.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        document.querySelector('.menu-toggle').classList.remove('active');
    }
});

/* ===== STATISTICS ANIMATION ===== */

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const finalNumber = parseInt(statNumber.textContent.replace(/\D/g, ''));
            const suffix = statNumber.textContent.replace(/\d/g, '');
            
            animateNumber(statNumber, 0, finalNumber, suffix, 2000);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-item').forEach(item => {
    observer.observe(item);
});

function animateNumber(element, start, end, suffix, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

/* ===== MODAL FUNCTIONS ===== */

function showJoinDialog() {
    const message = "Thank you for your interest in becoming a blood donor! Our team will contact you with the next steps. Together, we can save lives.";
    showModal("Join as Donor", message, "🩸");
}

function showRequestDialog() {
    const message = "Thank you for your blood request! Our team will contact you shortly. For urgent requests, please call our 24/7 hotline at +1 (555) 123-BLOOD.";
    showModal("Blood Request", message, "🚨");
}

function showVolunteerDialog(volunteerType) {
    const message = `Thank you for your interest in ${volunteerType} volunteering! We'll be in touch with details about how you can help make a difference.`;
    showModal(`${volunteerType} Volunteer`, message, "🤝");
}

function showModal(title, message, icon) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
        backdrop-filter: blur(5px);
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        max-width: 450px;
        margin: 0 20px;
        transform: scale(0.8);
        transition: transform 0.3s ease;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        position: relative;
    `;
    
    modalContent.innerHTML = `
        <div style="font-size: 4rem; margin-bottom: 1rem;">${icon}</div>
        <h3 style="color: #2c3e50; margin-bottom: 1rem; font-size: 1.5rem;">${title}</h3>
        <p style="color: #6c757d; line-height: 1.6; margin-bottom: 2rem; font-size: 1.1rem;">${message}</p>
        <button onclick="closeModal(this)" style="
            background: linear-gradient(135deg, #dc3545, #c82333);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 1rem;
        ">Close</button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal(modal);
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

function closeModal(element) {
    const modal = element.closest ? element.closest('div') : element;
    const modalContent = modal.querySelector('div');
    
    modal.style.opacity = '0';
    modalContent.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        if (modal.parentNode) {
            document.body.removeChild(modal);
        }
    }, 300);
}

/* ===== CONTACT FORM ===== */

function submitContactForm(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    showModal("Message Sent", "Thank you for your message! We'll get back to you as soon as possible.", "📧");
    form.reset();
}

/* ===== INTERACTIVE ENHANCEMENTS ===== */

// ... (keep the rest of your code here unchanged)

console.log('🩸 Blood Bucket - All systems ready! Ready to save lives together.');
