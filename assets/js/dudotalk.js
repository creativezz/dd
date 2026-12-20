// Keep navigation accessible even if scripts fail to load.
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
const mobile = window.matchMedia('(max-width: 960px)');

function showMenu(open) {
  menu.hidden = !mobile.matches;
  nav.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.firstElementChild.className = open ? 'fas fa-times' : 'fas fa-bars';
}

showMenu(false);
menu.addEventListener('click', () => showMenu(nav.hidden));
mobile.addEventListener('change', () => showMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    showMenu(false);
    menu.focus();
  }
});
