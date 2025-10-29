// Menu Mobile Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// Hero Carousel
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    slides[index].classList.add('active');
    if (indicators[index]) indicators[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

let carouselInterval;
function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000);
}

if (slides.length > 0) {
    startCarousel();
    const heroCarousel = document.getElementById('heroCarousel');
    if (heroCarousel) {
        heroCarousel.addEventListener('mouseenter', () => clearInterval(carouselInterval));
        heroCarousel.addEventListener('mouseleave', startCarousel);
    }
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            clearInterval(carouselInterval);
            startCarousel();
        });
    });
}

// Modal Functions
function openModal(service) {
    const modalId = 'modal' + service.charAt(0).toUpperCase() + service.slice(1);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(service) {
    const modalId = 'modal' + service.charAt(0).toUpperCase() + service.slice(1);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
});

// Form Validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        if (!data.name || !data.email || !data.message) {
            alert('Veuillez remplir tous les champs obligatoires');
            return;
        }
        alert('Votre message a été envoyé avec succès!');
        contactForm.reset();
    });
}

const devisForm = document.getElementById('devisForm');
if (devisForm) {
    devisForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(devisForm);
        const data = Object.fromEntries(formData);
        if (!data.name || !data.email || !data.service || !data.description) {
            alert('Veuillez remplir tous les champs obligatoires');
            return;
        }
        alert('Votre demande de devis a été envoyée!');
        devisForm.reset();
    });
}

// Scroll to Top Button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.style.cssText = `
    position: fixed; bottom: 30px; right: 30px; width: 50px; height: 50px;
    border-radius: 50%; background-color: #1A4C8C; color: white;
    border: none; font-size: 1.5rem; cursor: pointer; display: none; z-index: 999;
    transition: all 0.3s ease; box-shadow: 0 4px 6px rgba(0,0,0,0.2);
`;
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.pageYOffset > 300 ? 'block' : 'none';
});

// Get URL Parameters
function getUrlParameter(name) {
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

const serviceSelect = document.getElementById('service');
if (serviceSelect) {
    const serviceParam = getUrlParameter('service');
    if (serviceParam) serviceSelect.value = serviceParam;
}

console.log('MECASOUD ENGINEERING - Site chargé avec succès!');