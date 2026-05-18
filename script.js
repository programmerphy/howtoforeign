// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});

// Интерактивная кнопка "Начать изучать правильно"
const startButton = document.getElementById('startButton');
if (startButton) {
  startButton.addEventListener('click', () => {
    const methodSection = document.getElementById('method');
    
    startButton.textContent = '🌍 Отличный выбор!';
    startButton.style.backgroundColor = '#16a34a';
    startButton.style.transition = '0.3s';
    
    setTimeout(() => {
      if (methodSection) {
        methodSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => {
        startButton.textContent = '🌐 Начать изучать правильно';
        startButton.style.backgroundColor = '#06b6d4';
      }, 1500);
    }, 300);
  });
}

// Анимация появления при скролле
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .step').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

console.log('🌐 Каждый новый язык — это новая жизнь. Начни сегодня.');