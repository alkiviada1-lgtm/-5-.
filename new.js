const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
menu.classList.toggle('active');
});

// Опционально: закрытие меню при клике вне
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.remove('active');
  }
});