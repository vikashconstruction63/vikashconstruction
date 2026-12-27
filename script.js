// Mobile menu
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Contact form: opens WhatsApp with the details filled in
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `New enquiry\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nWork: ${d.get('work')}\nDetails: ${d.get('message')}`;
  window.open('https://wa.me/919118063388?text=' + encodeURIComponent(text), '_blank');
});

// Gentle entrance for the About text
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const watcher = new IntersectionObserver((items) => {
    items.forEach((item) => item.isIntersecting && item.target.classList.add('show'));
  });
  document.querySelectorAll('.reveal').forEach((el) => watcher.observe(el));
}

document.getElementById('year').textContent = new Date().getFullYear();
