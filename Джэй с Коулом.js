// Плавная прокрутка к якорям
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
  
  // Эффект параллакса для видео фона и изменение навигации
  window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      const video = document.getElementById('bgvideo');
      const topnav = document.getElementById('topnav');
      
      // Параллакс эффект для видео
      if (video) {
          video.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
      }
      
      // Изменение навигации при прокрутке
      if (topnav) {
          if (scrolled > 50) {
              topnav.classList.add('scrolled');
          } else {
              topnav.classList.remove('scrolled');
          }
      }
  });
  
  // Анимация появления элементов при прокрутке
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const fadeInOnScroll = () => {
      fadeElements.forEach(element => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;
          
          if (elementTop < window.innerHeight - elementVisible) {
              element.classList.add('visible');
          }
      });
  };
  
  // Проверяем при загрузке и при прокрутке
  window.addEventListener('load', fadeInOnScroll);
  window.addEventListener('scroll', fadeInOnScroll);
  
  // Функция для открытия окна с сериалом
  function openWindow(){
      const popup = window.open("https://flameserial.ru/season/860", "blank", "popup=yes,width=800,height=600");
      if (popup) {
          setTimeout(() => {
              if (!popup.closed) {
                  popup.close();
              }
          }, 5000);
      }
  }
  
  // Инициализация при загрузке страницы
  document.addEventListener('DOMContentLoaded', function() {
      console.log('Страница "Джэй и Коул" загружена!');
      
      // Добавляем класс visible к элементам, которые уже в зоне видимости
      fadeInOnScroll();
  });