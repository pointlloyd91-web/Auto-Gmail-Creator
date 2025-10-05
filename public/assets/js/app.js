// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navMenu.classList.toggle('show');
  });
}

// Year in footer
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Filtering and sorting
const chips = document.querySelectorAll('.chip');
const grid = document.querySelector('#gameGrid');
const cards = Array.from(document.querySelectorAll('.game-card'));
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');

let currentCategory = 'all';

function applyFilters() {
  const query = (searchInput?.value || '').trim().toLowerCase();

  cards.forEach(card => {
    const name = (card.dataset.name || '').toLowerCase();
    const category = card.dataset.category || 'other';

    const matchesCategory = currentCategory === 'all' || category === currentCategory;
    const matchesSearch = !query || name.includes(query);

    card.style.display = matchesCategory && matchesSearch ? '' : 'none';
  });
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    currentCategory = chip.dataset.filter || 'all';
    applyFilters();
  });
});

searchInput?.addEventListener('input', applyFilters);

sortSelect?.addEventListener('change', () => {
  const by = sortSelect.value;
  const visibleCards = cards.filter(c => c.style.display !== 'none');

  const sorted = [...visibleCards].sort((a, b) => {
    if (by === 'name') {
      return (a.dataset.name || '').localeCompare(b.dataset.name || '');
    }
    if (by === 'new') {
      // Fallback demo: random-ish by DOM index reversed
      return grid.children.length ? (Array.from(grid.children).indexOf(a) - Array.from(grid.children).indexOf(b)) : 0;
    }
    // default 'top' => rating desc
    const ra = parseFloat(a.dataset.rating || '0');
    const rb = parseFloat(b.dataset.rating || '0');
    return rb - ra;
  });

  sorted.forEach(card => grid.appendChild(card));
});

// Newsletter form fake submit
const form = document.querySelector('#subscribeForm');
const msg = document.querySelector('#nlMsg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailInput = document.querySelector('#email');
  const email = emailInput && 'value' in emailInput ? emailInput.value : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (msg) { msg.textContent = 'Please enter a valid email'; msg.style.color = '#ef4444'; }
    return;
  }
  if (msg) { msg.textContent = 'Thanks! Please check your inbox.'; msg.style.color = '#22c55e'; }
  if (form && 'reset' in form) { form.reset(); }
});
