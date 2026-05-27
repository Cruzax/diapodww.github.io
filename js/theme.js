/* ============================================================
   THEME.JS — Toggle dark / light + persistance localStorage
   ============================================================ */

const themeBtn = document.getElementById('theme-toggle');
const html     = document.documentElement;

function applyTheme(dark) {
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeBtn.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('diapo-theme', dark ? 'dark' : 'light');
}

/* Restaure la préférence sauvegardée */
applyTheme(localStorage.getItem('diapo-theme') === 'dark');

themeBtn.addEventListener('click', () => {
  applyTheme(html.getAttribute('data-theme') !== 'dark');
});
