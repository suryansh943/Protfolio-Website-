// ===== SMOOTH SCROLL BEHAVIOR =====
// This script handles smooth scrolling when navigation links are clicked
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        // Only scroll if the target element exists
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== NAVBAR ACTIVE STATE =====
// This script highlights the current section in the navigation menu
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    // Check which section is currently in viewport
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    // Remove active class from all links and add to current section
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== ADD SCROLL ANIMATION TO ELEMENTS =====
// This script adds a fade-in animation when elements come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        // Add animation class when element enters viewport
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply observer to skill cards and about content
const animatedElements = document.querySelectorAll('.skill-card, .info-item, .contact-card');
animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ===== BUTTON HOVER EFFECT =====
// This script adds a ripple effect to the CTA button
const ctaButton = document.querySelector('.cta-button');

if (ctaButton) {
    ctaButton.addEventListener('mouseover', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    ctaButton.addEventListener('mouseout', function() {
        this.style.transform = 'translateY(0)';
    });
}

// ===== CONTACT CARD INTERACTION =====
// This script adds visual feedback for contact cards
const contactCards = document.querySelectorAll('.contact-card');

contactCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===== CONSOLE LOG FOR DEBUGGING (Optional) =====
// Uncomment below lines for debugging purposes
// console.log('Portfolio website loaded successfully!');
// console.log('Total sections on page:', sections.length);
// console.log('Total navigation links:', navLinks.length);
