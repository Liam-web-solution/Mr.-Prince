// Data for predictions
const predictionsData = [
    
    { date: '19/DEC/2025', color: 'blue', predictions: ['1. Cfr Cluj – Over', '2. Dortmund – Win/ draw'] },
    { date: '18/DEC/2025', color: 'green', predictions: ['1. Galatasary – Over', '2. FC Twente – Win'] },
    { date: '17/DEC/2025', color: 'blue', predictions: ['1. Olympiacos – Win', '2. Ajax – Win'] },
    { date: '16/DEC/2025', color: 'green', image: "images/ARNOLD.jpg", predictions: ['1. Chelsea – Win', '2. PSV – Win'] },
    { date: '15/DEC/2025', color: 'green', predictions: ['1. Fanebache – Win', '2. Man U – Win/ draw'] },
    { date: '14/DEC/2025', color: 'blue', predictions: ['1. Mancity – Win/ draw', '2. Astin Villa – Win'] },
    { date: '13/DEC/2025', color: 'green', predictions: ['1. Chelsea – Win', '2. Liverpool – Win', '3. Barcelona – Win'] },
    { date: '12/DEC/2025', color: 'blue', predictions: ['1. Den. Haag – Win', '2. Cfr Cluj Game – Win'] },
    { date: '9/DEC/2025', color: 'green', predictions: ['1. Bayern Match Over 2.5', '2. Barcelona Match Over 1.5'] },
]

// Data for packages
const packagesData = [
    { 
        title: 'High Stakers', 
        prices: ['UGX 80K Monthly', 'UGX 40k weekly'], 
        features: ['Daily odd 2+'], 
       
    },
    { 
        title: 'ODD 2 VIP', 
        prices: ['UGX 50K Monthly', 'UGX 20K Weekly'], 
        features: ['Odd 2 daily'] ,
       
    },
    { 
        title: 'Pointer 3', 
        prices: ['UGX 60K Monthly', 'UGX 30K weekly'], 
        features: ['Odd 3+ daily'],
      
    },
    { 
        title: 'Winning Community 0dd 1.5', 
        prices: ['UGX 40K Monthly', 'UGX 15K Weekly'], 
        features: ['Odd 1.5+ daily'],
        
    },
    { 
        title: 'Rollover', 
        prices: ['UGX 20K 15 days'], 
        features: ['Capital 10k', 'Make 2.5M in 15 days'] 
    },
    { 
        title: 'Katambula', 
        prices: ['Odd 10, 15, 20, 50, 100+', 'UGX 50K Monthly', 'UGX 10K Per ticket'], 
        features: ['Mid week moving ticket', 'Weekend moving ticket'],
        
    }
];

// Data for testimonials
const testimonialsData = [
    { 
        name: 'Olara Johnson', 
        image: 'images/ARNOLD.jpg',
        text: "Mr.Princes's tips have completely changed my approach to betting. I was consistently losing before, but with his guidance and analysis, I've been profitable for 6 straight months.",
        rating: 5
    },
    { 
        name: 'Ssemugabi Ben', 
        image: 'images/Ssemugabi-Ben.jpg',
        text: "Outstanding support and excellent features. The team is responsive and the platform is intuitive to use. 5 stars!",
        rating: 4.5
    },
    { 
        name: 'Karungi Tyla', 
        image: 'images/tyla.jpg',
        text: "The detailed analysis that comes with each tip is invaluable. Even when a tip doesn't win, I understand why it was recommended. This education is worth as much as the winning tips.",
        rating: 5
    },
    { 
        name: 'Twine Wilson', 
        image: 'images/Twine-Wilson.jpg',
        text: "I've tried several tipsters over the years, but Mr.Prince's consistency is unmatched. His focus on value betting rather than just winners makes all the difference in the long run.",
        rating: 5
    },
    { 
        name: 'Jojo', 
        image: 'images/betting.webp',
        text: "I managed to get my first Million from Mr.Prince's rollover odds 🎉🍾",
        rating: 5
    },
    { 
        name: 'Ddumba Taylor', 
        image: 'images/ddumba.jpg',
        text: "Betting made easy by Mr.Prince.Imagine making 5 Milions effortlessly in one week with capital of 1k. Katambula🦾",
        rating: 4.5
    }
];

// DOM Elements
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navigationMenu = document.getElementById('navigationMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileOverlay = document.getElementById('mobileOverlay');
const navLinks = document.querySelectorAll('.nav-link');
const predictionsGrid = document.querySelector('.predictions-grid');
const packagesGrid = document.querySelector('.packages-grid');
const testimonialsScroll = document.getElementById('testimonialsScroll');
const pauseTestimonialsBtn = document.getElementById('pauseTestimonials');
const playTestimonialsBtn = document.getElementById('playTestimonials');
const currentYearSpan = document.getElementById('currentYear');

// Generate prediction cards
function generatePredictionCards() {
    predictionsGrid.innerHTML = '';
    
    predictionsData.forEach(prediction => {
        const card = document.createElement('div');
        card.className = 'prediction-card';
        
        const dateClass = prediction.color === 'green' ? 'date-green' : 'date-blue';
        
        card.innerHTML = `
            <div class="prediction-date ${dateClass}">${prediction.date}</div>
            <div class="prediction-list">
                ${prediction.predictions.map(p => `<div>${p}</div>`).join('')}
                ${prediction.code ? `<div class="prediction-code">${prediction.code}</div>` : ''}
            </div>
           
        `;
        
        predictionsGrid.appendChild(card);
    });
}

// Generate package cards
function generatePackageCards() {
    packagesGrid.innerHTML = '';
    
    packagesData.forEach(packageItem => {
        const card = document.createElement('div');
        card.className = 'package-card';
        
        card.innerHTML = `
            <h3>${packageItem.title}</h3>
            ${packageItem.prices.map(price => `<div class="package-price">${price}</div>`).join('')}
            <ul class="package-features">
                ${packageItem.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <a href="https://whatsapp.com/channel/0029VbBE3BF8kyyO33RTQr3a">
        <button class="package-button">Get Now</button>
    </a>
        `;
        
        packagesGrid.appendChild(card);
    });
}

// Generate testimonials
function generateTestimonials() {
    // Create duplicate array for seamless scrolling
    const duplicatedTestimonials = [...testimonialsData, ...testimonialsData];
    
    testimonialsScroll.innerHTML = '';
    
    duplicatedTestimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(testimonial.rating)) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === Math.ceil(testimonial.rating) && testimonial.rating % 1 !== 0) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        card.innerHTML = `
            <img src="${testimonial.image}" alt="${testimonial.name}" class="testimonial-image">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-rating">${stars}</div>
            <div class="testimonial-name">${testimonial.name}</div>
        `;
        
        testimonialsScroll.appendChild(card);
    });
}

// Mobile menu functionality
function initMobileMenu() {
    mobileMenuToggle.addEventListener('click', () => {
        navigationMenu.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    mobileMenuClose.addEventListener('click', () => {
        navigationMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    mobileOverlay.addEventListener('click', () => {
        navigationMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navigationMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

// Set active nav link
function initNavLinks() {
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Header scroll effect
function initHeaderScroll() {
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.main-header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Testimonials controls
function initTestimonialsControls() {
    pauseTestimonialsBtn.addEventListener('click', () => {
        testimonialsScroll.classList.add('paused');
    });
    
    playTestimonialsBtn.addEventListener('click', () => {
        testimonialsScroll.classList.remove('paused');
    });
    
    // Pause on hover
    testimonialsScroll.addEventListener('mouseenter', () => {
        testimonialsScroll.classList.add('paused');
    });
    
    testimonialsScroll.addEventListener('mouseleave', () => {
        testimonialsScroll.classList.remove('paused');
    });
    
    // Touch events for mobile
    let isTouching = false;
    
    testimonialsScroll.addEventListener('touchstart', () => {
        isTouching = true;
        testimonialsScroll.classList.add('paused');
    });
    
    testimonialsScroll.addEventListener('touchend', () => {
        isTouching = false;
        setTimeout(() => {
            if (!isTouching) {
                testimonialsScroll.classList.remove('paused');
            }
        }, 2000);
    });
}

// Package button handlers
function initPackageButtons() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('package-button') || 
            e.target.closest('.package-button')) {
            const card = e.target.closest('.package-card');
            const packageName = card.querySelector('h3').textContent;
            const prices = Array.from(card.querySelectorAll('.package-price'))
                .map(el => el.textContent)
                .join(', ');
            
            // Visual feedback
            e.target.style.transform = 'scale(0.98)';
            setTimeout(() => {
                e.target.style.transform = '';
            }, 150);
            
            // Show confirmation (in production, this would link to payment)
            alert(`Selected: ${packageName}\nPrices: ${prices}\n\nYou will be redirected to the secure payment page.`);
        }
    });
}

// Set current year in footer
function setCurrentYear() {
    const currentYear = new Date().getFullYear();
    currentYearSpan.textContent = currentYear;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Generate dynamic content
    generatePredictionCards();
    generatePackageCards();
    generateTestimonials();
    
    // Initialize functionality
    initMobileMenu();
    initNavLinks();
    initHeaderScroll();
    initTestimonialsControls();
    initPackageButtons();
    setCurrentYear();
    
    // Add hover effects to package cards
    const packageCards = document.querySelectorAll('.package-card');
    packageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add touch feedback for mobile
    const packageButtons = document.querySelectorAll('.package-button');
    packageButtons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.opacity = '0.9';
        });
        
        button.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    // Reset mobile menu if screen becomes large
    if (window.innerWidth > 768) {
        navigationMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});