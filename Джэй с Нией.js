// Создание анимированных частиц фона
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const colors = ['#6c43f5', '#43a1f5', '#ffcc00', '#ff9900'];
    
    // Очистка существующих частиц
    particlesContainer.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Случайные свойства
        const size = Math.random() * 20 + 5;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 15;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.background = color;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        particlesContainer.appendChild(particle);
    }
}

// Анимация появления элементов при прокрутке
function animateOnScroll() {
    const elements = document.querySelectorAll('.character-card, .relationship');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

// Плавная прокрутка для навигации
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.topnav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Для внешних ссылок не применяем плавную прокрутку
            if (this.getAttribute('href').startsWith('http') || 
                this.getAttribute('href').includes('../')) return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Подсветка активного раздела при прокрутке
function highlightActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.topnav a');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 100)) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentSection)) {
            link.classList.add('active');
        }
    });
}

// Инициализация всех функций
function init() {
    createParticles();
    
    // Установка начальных стилей для анимации
    const elements = document.querySelectorAll('.character-card, .relationship');
    elements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(30px)";
        element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    });
    
    // Запуск анимации при загрузке
    setTimeout(animateOnScroll, 300);
    
    // Инициализация плавной прокрутки
    initSmoothScroll();
    
    // Обработчики событий
    window.addEventListener('scroll', () => {
        animateOnScroll();
        highlightActiveSection();
    });
    
    // Ресайз для адаптивности
    window.addEventListener('resize', createParticles);
}

// Запуск при полной загрузке DOM
document.addEventListener('DOMContentLoaded', init);