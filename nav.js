/* Inject shared navbar + footer into every page */
const NAV_HTML = `
<nav class="navbar navbar-expand-lg">
  <div class="container">
    <a class="navbar-brand" href="index.html">
      <span class="brand-icon"><i class="fa-solid fa-database"></i></span>
      Data<span class="brand-dot">Verse</span>
      <span style="color:var(--cyan);font-size:0.7rem;font-weight:500;letter-spacing:.06em;margin-left:2px;">AI</span>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
      <i class="fa-solid fa-bars"></i>
    </button>
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-1">
        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="explorer.html">Explorer</a></li>
        <li class="nav-item"><a class="nav-link" href="categories.html">Categories</a></li>
        <li class="nav-item"><a class="nav-link" href="analytics.html">Analytics</a></li>
        <li class="nav-item"><a class="nav-link" href="favorites.html">Favorites</a></li>
        <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
        <li class="nav-item ms-2"><a class="nav-link nav-cta" href="explorer.html"><i class="fa-solid fa-search"></i> Explore</a></li>
      </ul>
    </div>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4">
        <div class="footer-brand">DataVerse<span style="color:var(--cyan)">AI</span></div>
        <p class="footer-desc">A centralized AI-powered portal for discovering, exploring, and analyzing research datasets — built for students and researchers.</p>
        <div class="social-links mt-4">
          <a href="#" class="social-link"><i class="fa-brands fa-github"></i></a>
          <a href="#" class="social-link"><i class="fa-brands fa-linkedin"></i></a>
          <a href="#" class="social-link"><i class="fa-brands fa-twitter"></i></a>
          <a href="#" class="social-link"><i class="fa-solid fa-envelope"></i></a>
        </div>
      </div>
      <div class="col-6 col-lg-2 offset-lg-2">
        <p class="footer-heading">Navigate</p>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="explorer.html">Dataset Explorer</a></li>
          <li><a href="categories.html">Categories</a></li>
          <li><a href="analytics.html">Analytics</a></li>
        </ul>
      </div>
      <div class="col-6 col-lg-2">
        <p class="footer-heading">Account</p>
        <ul class="footer-links">
          <li><a href="favorites.html">Favorites</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="#">API Docs</a></li>
          <li><a href="#">GitHub</a></li>
        </ul>
      </div>
      <div class="col-lg-2">
        <p class="footer-heading">Tech Stack</p>
        <ul class="footer-links">
          <li><a href="#">HTML5 / CSS3</a></li>
          <li><a href="#">Bootstrap 5</a></li>
          <li><a href="#">Chart.js</a></li>
          <li><a href="#">Font Awesome</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 DataVerse-AI · M.Tech AI &amp; Data Science Project</p>
      <p style="color:var(--text-muted);font-size:0.75rem;">Built with <span style="color:var(--cyan)">♥</span> for portfolio &amp; GitHub</p>
    </div>
  </div>
</footer>
<a href="#" id="backToTop" title="Back to top"><i class="fa-solid fa-chevron-up"></i></a>`;

document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('nav-placeholder');
  const footEl = document.getElementById('footer-placeholder');
  if (navEl)  navEl.innerHTML = NAV_HTML;
  if (footEl) footEl.innerHTML = FOOTER_HTML;
});
