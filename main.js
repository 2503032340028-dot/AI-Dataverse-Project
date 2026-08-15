/* DataVerse-AI — Global JS */

// ── FAVORITES (localStorage) ──
const FAV_KEY = 'dv_favorites';

function getFavorites() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
  catch { return []; }
}

function saveFavorites(arr) {
  localStorage.setItem(FAV_KEY, JSON.stringify(arr));
}

function toggleFavorite(id, title) {
  let favs = getFavorites();
  const idx = favs.findIndex(f => f.id === id);
  if (idx === -1) {
    favs.push({ id, title, added: new Date().toISOString() });
    showToast(`<i class="fa-solid fa-star"></i> Added "${title}" to Favorites`);
  } else {
    favs.splice(idx, 1);
    showToast(`<i class="fa-regular fa-star"></i> Removed from Favorites`);
  }
  saveFavorites(favs);
  refreshFavButtons();
}

function isFavorite(id) {
  return getFavorites().some(f => f.id === id);
}

function refreshFavButtons() {
  document.querySelectorAll('.btn-fav').forEach(btn => {
    const id = btn.dataset.id;
    btn.classList.toggle('active', isFavorite(id));
    btn.querySelector('i').className = isFavorite(id) ? 'fa-solid fa-star' : 'fa-regular fa-star';
  });
}

// ── TOAST ──
let toastTimer;
function showToast(html) {
  let toast = document.getElementById('dv-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'dv-toast';
    toast.className = 'toast-dv';
    document.body.appendChild(toast);
  }
  toast.innerHTML = html;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── BACK TO TOP ──
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── FILTER PILLS ──
function initFilterPills() {
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', function () {
      const group = this.closest('.filter-row');
      if (group) {
        group.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      }
      this.classList.add('active');
    });
  });
}

// ── FAV BUTTONS ──
function initFavButtons() {
  document.querySelectorAll('.btn-fav').forEach(btn => {
    btn.addEventListener('click', function () {
      toggleFavorite(this.dataset.id, this.dataset.title);
    });
  });
  refreshFavButtons();
}

// ── ACTIVE NAV LINK ──
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === page);
  });
}

// ── SCROLL ANIMATIONS ──
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── SEARCH ──
function initSearch() {
  const input = document.querySelector('.search-wrapper input');
  const btn   = document.querySelector('.search-btn');
  if (!input) return;

  const doSearch = () => {
    const q = input.value.trim();
    if (q) {
      window.location.href = `explorer.html?q=${encodeURIComponent(q)}`;
    }
  };

  btn?.addEventListener('click', doSearch);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
}

// ── TYPEWRITER (hero) ──
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = ['Datasets', 'Insights', 'Knowledge', 'Research'];
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const word = words[wi];
    el.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
    if (!deleting && ci > word.length) { deleting = true; setTimeout(type, 1400); return; }
    if (deleting && ci < 0)           { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
    setTimeout(type, deleting ? 60 : 110);
  }
  type();
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initBackToTop();
  initFilterPills();
  initFavButtons();
  initScrollReveal();
  initSearch();
  initTypewriter();
});
