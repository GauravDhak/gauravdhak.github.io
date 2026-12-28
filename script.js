const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const links = [...nav.querySelectorAll('a')];

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    links.forEach(a => a.getAttribute('href') === '#' + e.target.id
      ? a.setAttribute('aria-current', 'true')
      : a.removeAttribute('aria-current'));
  });
}, { rootMargin: '-30% 0px -65% 0px' });
links.forEach(a => observer.observe(document.querySelector(a.getAttribute('href'))));
