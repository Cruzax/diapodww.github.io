/* ============================================================
   NAV.JS — Navigation du slideshow
   ============================================================ */

const slides = document.querySelectorAll('.slide');
const pb     = document.getElementById('pb');
const sti    = document.getElementById('sti');
const snav   = document.getElementById('snav');
const dotsEl = document.getElementById('dots');
let cur = 0;

/* ── Génération des dots ── */
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' on' : '');
  d.setAttribute('aria-label', `Slide ${i + 1}`);
  d.onclick = () => go(i);
  dotsEl.appendChild(d);
});
const dotBtns = dotsEl.querySelectorAll('.dot');

/* ── Changement de slide ── */
function go(n) {
  if (n === cur) return;

  slides[cur].classList.remove('active');
  slides[cur].classList.add('exit');
  const prev = cur;

  cur = Math.max(0, Math.min(slides.length - 1, n));
  slides[cur].classList.add('active');

  setTimeout(() => slides[prev].classList.remove('exit'), 480);

  dotBtns.forEach((d, i) => d.classList.toggle('on', i === cur));
  pb.style.width   = ((cur + 1) / slides.length * 100) + '%';
  sti.textContent  = slides[cur].dataset.title || '';
  snav.textContent = (cur + 1) + ' / ' + slides.length;
}

/* ── Contrôles clavier ── */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(cur + 1); }
  if (e.key === 'ArrowLeft')                    { e.preventDefault(); go(cur - 1); }
  if (e.key === 'Home')                           go(0);
  if (e.key === 'End')                            go(slides.length - 1);
});

/* ── Boutons précédent / suivant ── */
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);

/* ── Clic zone gauche / droite ── */
document.addEventListener('click', e => {
  if (e.target.closest('#prev, #next, #dots, #theme-toggle')) return;
  if (e.clientX < window.innerWidth / 2) go(cur - 1);
  else go(cur + 1);
});

/* ── Swipe tactile ── */
let touchX = 0;
document.addEventListener('touchstart', e => {
  touchX = e.touches[0].clientX;
}, { passive: true });
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) go(dx < 0 ? cur + 1 : cur - 1);
}, { passive: true });

/* ── Init ── */
slides[cur].classList.add('active');
pb.style.width   = ((cur + 1) / slides.length * 100) + '%';
sti.textContent  = slides[cur].dataset.title || '';
snav.textContent = (cur + 1) + ' / ' + slides.length;
