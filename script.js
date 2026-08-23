document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-button');
const links = document.querySelector('.nav-links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
