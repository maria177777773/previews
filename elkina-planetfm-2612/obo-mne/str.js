/* первый экран: портрет поворачивается за мышью */
(() => {
const ramka = document.querySelector('.ge-foto');
if (!ramka || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
const img = ramka.querySelector('img');
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = ramka.getBoundingClientRect();
  if (r.bottom < 0) return;
  const x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / innerWidth * 2));
  const y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / innerHeight * 2));
  img.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
  img.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
}, { passive: true });
})();
