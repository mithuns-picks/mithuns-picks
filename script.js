const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');
function applyFilter(category) {
  filters.forEach(button => button.classList.toggle('active', button.dataset.filter === category));
  cards.forEach(card => card.hidden = category !== 'All' && card.dataset.category !== category);
}
filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
document.querySelectorAll('.category-card').forEach(card => card.addEventListener('click', () => {
  const category = card.dataset.filter;
  applyFilter(category);
}));
document.getElementById('year').textContent = new Date().getFullYear();
