const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
document.documentElement.classList.add('js');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
