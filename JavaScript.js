// Don Churros Gomez - Slideshow & Interactive Features

class Slideshow {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.slides = this.container.querySelectorAll('.slide');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    init() {
        // Show first slide
        this.showSlide(0);
        
        // Add navigation buttons
        const prevBtn = this.container.querySelector('.prev-btn');
        const nextBtn = this.container.querySelector('.next-btn');
        
        if (prevBtn) prevBtn.onclick = () => this.navigate(-1);
        if (nextBtn) nextBtn.onclick = () => this.navigate(1);
        
        // Auto-play
        this.autoPlay();
        
        // Pause on hover
        this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.container.addEventListener('mouseleave', () => this.autoPlay());
    }
    
    showSlide(n) {
        if (this.slides.length === 0) return;
        
        // Wrap around
        if (n >= this.slides.length) this.currentSlide = 0;
        if (n < 0) this.currentSlide = this.slides.length - 1;
        
        // Hide all slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        
        // Show current slide
        this.slides[this.currentSlide].classList.add('active');
        
        // Update counter
        const counter = this.container.querySelector('.slide-counter');
        if (counter) {
            counter.textContent = `${this.currentSlide + 1} / ${this.slides.length}`;
        }
    }
    
    navigate(direction) {
        this.currentSlide += direction;
        this.showSlide(this.currentSlide);
        this.stopAutoPlay();
        this.autoPlay();
    }
    
    autoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.currentSlide++;
            this.showSlide(this.currentSlide);
        }, 6000); // Change slide every 6 seconds for steady pace
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// AI Helper Function
function initAIHelper() {
    const aiButton = document.getElementById('ai-button');
    if (!aiButton) return;
    
    aiButton.addEventListener('click', function () {
        const query = document.getElementById('ai-query').value.toLowerCase();
        const response = document.getElementById('ai-response');
        
        if (!query) {
            response.textContent = '❌ Por favor ingresa algo para buscar.';
            return;
        }
        
        let result = '';
        
        // Keyword matching
        if (query.includes('menu') || query.includes('churro') || query.includes('comida')) {
            result = '✓ Para ver el menú con los churros deliciosos visita: MENU';
        }
        else if (query.includes('location') || query.includes('ubicacion') || query.includes('horas') || query.includes('horario') || query.includes('abierto') || query.includes('cerrado')) {
            result = '✓ Para ubicaciones y horarios, visita: LOCATIONS';
        }
        else if (query.includes('review') || query.includes('resena') || query.includes('opinion') || query.includes('comentario')) {
            result = '✓ Para reseñas de clientes, visita: REVIEWS';
        }
        else if (query.includes('about') || query.includes('nosotros') || query.includes('historia') || query.includes('informacion')) {
            result = '✓ Para saber más sobre nosotros, visita: ABOUT';
        }
        else if (query.includes('precio') || query.includes('costo') || query.includes('dinero')) {
            result = '✓ Los precios están en la página MENU. ¡Muy asequibles!';
        }
        else {
            result = '✓ Excelente pregunta! Prueba buscando: MENU, LOCATIONS, REVIEWS o ABOUT';
        }
        
        response.textContent = result;
    });
    
    // Allow Enter key to submit
    const aiQuery = document.getElementById('ai-query');
    if (aiQuery) {
        aiQuery.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                aiButton.click();
            }
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    // Initialize slideshows
    const slideshows = document.querySelectorAll('[id*="slideshow"]');
    slideshows.forEach(slideshow => {
        new Slideshow(slideshow.id);
    });
    
    // Initialize AI helper
    initAIHelper();
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
