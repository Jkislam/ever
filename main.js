// ===== DOM Elements =====
const header = document.getElementById('header');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const hamburger = document.querySelector('.hamburger');
const appointmentForm = document.getElementById('appointmentForm');
const successMessage = document.getElementById('successMessage');
const carouselDots = document.getElementById('carouselDots');
const sideTestimonials = document.getElementById('sideTestimonials');
const testimonialQuote = document.getElementById('testimonialQuote');
const testimonialAuthor = document.getElementById('testimonialAuthor');

// Testimonials data
const testimonials = [
    {
        quote: "After being told I needed open-heart surgery, I was terrified. The cardiac team at Evercare walked me through every step. The surgery was a complete success — I'm back to running 5km every morning.",
        name: "Rahim Uddin Chowdhury",
        role: "Business Executive",
        location: "Dhaka",
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1de396b82-1763296323320.png",
        specialty: "Cardiac Surgery"
    },
    {
        quote: "When my son was diagnosed with leukemia, we feared we would have to fly to India. Evercare's oncology team provided the exact same treatment — and he has been in remission for 3 years.",
        name: "Nasrin Akter Begum",
        role: "Mother & Teacher",
        location: "Sylhet",
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1856c0507-1763301330286.png",
        specialty: "Oncology"
    },
    {
        quote: "My knee replacement was performed with such precision. I was walking without pain within two weeks. The physiotherapy team was exceptional — truly international standard.",
        name: "Kamal Hossain Khan",
        role: "Retired Civil Servant",
        location: "Chittagong",
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ac885670-1772084351942.png",
        specialty: "Orthopedics"
    }
];

let currentTestimonial = 0;
let autoAdvanceTimer;

// ===== Header Scroll Effect =====
function handleHeaderScroll() {
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });

// ===== Mobile Menu Toggle =====
mobileMenuToggle.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// ===== Scroll Reveal Animation =====
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(el => observer.observe(el));
}

// ===== Specialty Cards Hover Effect =====
function initSpecialtyCards() {
    const cards = document.querySelectorAll('.specialty-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            cards.forEach(c => c.classList.remove('border-gold'));
            card.classList.add('border-gold');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('border-gold');
        });
    });
}

// ===== Testimonials Carousel =====
function updateTestimonial(index) {
    const t = testimonials[index];
    
    // Update quote
    testimonialQuote.innerHTML = `<blockquote class="testimonial-quote">${t.quote}</blockquote>`;
    
    // Update author
    testimonialAuthor.innerHTML = `
        <div class="author-image">
            <img src="${t.image}" alt="${t.name}">
        </div>
        <div class="author-info">
            <div class="author-name">${t.name}</div>
            <div class="author-details">${t.role} · ${t.location}</div>
        </div>
        <span class="author-specialty">${t.specialty}</span>
    `;
    
    // Update dots
    document.querySelectorAll('.dot').forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Update side testimonials
    document.querySelectorAll('.side-testimonial').forEach((side, i) => {
        if (i === index) {
            side.classList.add('active');
        } else {
            side.classList.remove('active');
        }
    });
    
    // Reset and start auto-advance timer
    clearInterval(autoAdvanceTimer);
    startAutoAdvance();
}

function startAutoAdvance() {
    autoAdvanceTimer = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial(currentTestimonial);
    }, 6000);
}

// Dot click handlers
document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        updateTestimonial(currentTestimonial);
    });
});

// Side testimonial click handlers
document.querySelectorAll('.side-testimonial').forEach((side, index) => {
    side.addEventListener('click', () => {
        currentTestimonial = index;
        updateTestimonial(currentTestimonial);
    });
});

// ===== Appointment Form =====
if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('fullName').value,
            phone: document.getElementById('phoneNumber').value,
            department: document.getElementById('department').value,
            date: document.getElementById('preferredDate').value,
            message: document.getElementById('message').value
        };
        
        console.log('Appointment Request:', formData);
        
        // Show success message
        appointmentForm.classList.add('hidden');
        successMessage.classList.remove('hidden');
        
        // Reset form after 4 seconds
        setTimeout(() => {
            appointmentForm.reset();
            appointmentForm.classList.remove('hidden');
            successMessage.classList.add('hidden');
        }, 4000);
    });
}

// ===== Floating Cards Mouse Parallax =====
const hero = document.getElementById('hero');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
        
        hero.style.setProperty('--mx', `${x}px`);
        hero.style.setProperty('--my', `${y}px`);
    });
}

// ===== Doctor Cards Hover Effect =====
function initDoctorCards() {
    const cards = document.querySelectorAll('.doctor-card');
    
    cards.forEach(card => {
        const tags = card.querySelector('.doctor-tags');
        
        card.addEventListener('mouseenter', () => {
            if (tags) tags.style.opacity = '1';
        });
        
        card.addEventListener('mouseleave', () => {
            if (tags) tags.style.opacity = '0';
        });
    });
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href !== '#') {
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== Initialize everything when DOM is loaded =====
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initSpecialtyCards();
    initDoctorCards();
    
    // Set min date for appointment date picker (today + 1 day)
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const year = tomorrow.getFullYear();
        const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const day = String(tomorrow.getDate()).padStart(2, '0');
        dateInput.min = `${year}-${month}-${day}`;
    }
    
    // Start testimonial carousel
    startAutoAdvance();
});

// ===== Handle window resize =====
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth >= 1024) {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    }, 250);
});