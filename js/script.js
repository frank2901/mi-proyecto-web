// --- Carousel Logic ---
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let carouselInterval;

function showSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function setSlide(index) {
    clearInterval(carouselInterval);
    showSlide(index);
    startCarousel(); // Restart interval after manual change
}

function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000);
}

// Initialize
startCarousel();

// --- Scroll Animation Logic (Intersection Observer) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing after it's visible if you want it to stay
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const reveals = document.querySelectorAll('.scroll-reveal');
reveals.forEach(el => observer.observe(el));

// --- Header Dynamic Style ---
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '0.8rem 5%';
        header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    } else {
        header.style.padding = '1.5rem 5%';
        header.style.boxShadow = 'none';
    }
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// --- Mini Sliders Logic ---
const miniSliders = document.querySelectorAll('.mini-slider');

miniSliders.forEach(slider => {
    const images = slider.querySelectorAll('img');
    let currentImg = 0;
    const interval = parseInt(slider.getAttribute('data-interval')) || 3000;

    if (images.length > 1) {
        setInterval(() => {
            images[currentImg].classList.remove('active');
            currentImg = (currentImg + 1) % images.length;
            images[currentImg].classList.add('active');
        }, interval);
    }
});
