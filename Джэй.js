// Ultra fast loading
document.addEventListener('DOMContentLoaded', function() {
      // Проверка авторизации
      const hasAuthenticated = localStorage.getItem('ninjagoAuthenticated');
      if (!hasAuthenticated) {
          window.location.href = 'auth.html';
          return;
      }
      
      // Добавляем кнопку выхода
      addLogoutButton();
      
      // Hide loader immediately
      const loader = document.getElementById('loader');
      if (loader) {
          setTimeout(() => {
              loader.classList.add('hidden');
          }, 300);
      }
      
      // Animate stats
      setTimeout(() => {
          document.querySelectorAll('.stat-fill').forEach(bar => {
              const value = bar.getAttribute('data-value');
              bar.style.width = value + '%';
          });
      }, 500);
  });
  
  // Simple functions
  function openWindow() {
      window.open(
          "https://evenserial.ru/lego_ninjago_masters_of_spinjitzu-3029.html", 
          "blank", 
          "width=800,height=600"
      );
  }
  
  // Функция добавления кнопки выхода
  function addLogoutButton() {
      const navContainer = document.querySelector('.nav-container');
      if (navContainer && !document.querySelector('.logout-btn')) {
          const logoutLink = document.createElement('a');
          logoutLink.href = '#';
          logoutLink.className = 'nav-link logout-btn';
          logoutLink.innerHTML = '<i class="fas fa-sign-out-alt"></i><span>ВЫХОД</span>';
          logoutLink.onclick = function(e) {
              e.preventDefault();
              if (confirm('Точно хочешь выйти из зоны ниндзя?')) {
                  localStorage.removeItem('ninjagoAuthenticated');
                  localStorage.removeItem('ninjagoUserChoice');
                  localStorage.removeItem('ninjagoVisitReason');
                  window.location.href = 'auth.html';
              }
          };
          navContainer.appendChild(logoutLink);
      }
  }