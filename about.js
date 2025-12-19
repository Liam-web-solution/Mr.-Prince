// About Page JavaScript

// DOM Elements
const currentYearSpan = document.getElementById('currentYear');

// Set current year in footer
function setCurrentYear() {
    const currentYear = new Date().getFullYear();
    if (currentYearSpan) {
        currentYearSpan.textContent = currentYear;
    }
}

// Animate stats counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        const suffix = stat.textContent.replace(/[0-9]/g, '').trim();
        
        let current = 0;
        const increment = target / 100;
        const duration = 2000;
        const step = duration / 100;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (suffix === '%') {
                stat.textContent = Math.round(current) + suffix;
            } else if (target >= 1000) {
                // Format numbers with commas
                stat.textContent = Math.round(current).toLocaleString() + suffix;
            } else {
                stat.textContent = Math.round(current) + suffix;
            }
        }, step);
    });
}

// Add scroll animation for expertise cards
function setupScrollAnimations() {
    const expertiseCards = document.querySelectorAll('.expertise-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    expertiseCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Testimonial carousel for mobile
function setupTestimonialCarousel() {
    const testimonialsContainer = document.querySelector('.testimonials-container');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    if (window.innerWidth < 768 && testimonialsContainer && testimonialCards.length > 1) {
        testimonialsContainer.style.display = 'flex';
        testimonialsContainer.style.overflowX = 'auto';
        testimonialsContainer.style.scrollSnapType = 'x mandatory';
        testimonialsContainer.style.gap = '0';
        
        testimonialCards.forEach((card, index) => {
            card.style.flex = '0 0 85%';
            card.style.scrollSnapAlign = 'center';
            card.style.margin = '0 10px';
            card.style.width = '85%';
        });
        
        // Add scroll indicators
        const indicators = document.createElement('div');
        indicators.className = 'carousel-indicators';
        indicators.style.display = 'flex';
        indicators.style.justifyContent = 'center';
        indicators.style.gap = '10px';
        indicators.style.marginTop = '20px';
        
        for (let i = 0; i < testimonialCards.length; i++) {
            const indicator = document.createElement('button');
            indicator.className = 'carousel-indicator';
            indicator.setAttribute('data-index', i);
            indicator.style.width = '10px';
            indicator.style.height = '10px';
            indicator.style.borderRadius = '50%';
            indicator.style.border = 'none';
            indicator.style.backgroundColor = i === 0 ? 'var(--primary)' : 'var(--light-gray)';
            indicator.style.cursor = 'pointer';
            indicator.style.transition = 'background-color 0.3s';
            
            indicator.addEventListener('click', () => {
                const scrollLeft = testimonialCards[i].offsetLeft - testimonialsContainer.offsetLeft;
                testimonialsContainer.scrollTo({
                    left: scrollLeft,
                    behavior: 'smooth'
                });
                updateIndicators(i);
            });
            
            indicators.appendChild(indicator);
        }
        
        testimonialsContainer.parentNode.appendChild(indicators);
        
        // Update indicators on scroll
        let scrollTimeout;
        testimonialsContainer.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const scrollLeft = testimonialsContainer.scrollLeft;
                const cardWidth = testimonialCards[0].offsetWidth + 20; // including margin
                const currentIndex = Math.round(scrollLeft / cardWidth);
                updateIndicators(currentIndex);
            }, 100);
        });
        
        function updateIndicators(index) {
            document.querySelectorAll('.carousel-indicator').forEach((indicator, i) => {
                indicator.style.backgroundColor = i === index ? 'var(--primary)' : 'var(--light-gray)';
            });
        }
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setCurrentYear();
    
    // Start stats animation when page loads
    setTimeout(animateStats, 500);
    
    // Setup scroll animations
    setTimeout(setupScrollAnimations, 1000);
    
    // Setup testimonial carousel for mobile
    setupTestimonialCarousel();
    
    // Re-setup carousel on window resize
    window.addEventListener('resize', function() {
        setupTestimonialCarousel();
    });
});

// Handle smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.hash && e.target.hash.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(e.target.hash);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    }
});

// Add parallax effect to stats section
window.addEventListener('scroll', function() {
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.2;
        statsSection.style.backgroundPosition = `center ${rate}px`;
    }
});