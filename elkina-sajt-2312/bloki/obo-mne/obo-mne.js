/* Короткий блок «Обо мне»: стопка снимков листается нажатием, смахиванием и кнопкой */
(() => {
  const blok = document.getElementById('obo-mne');
  const stopka = blok && blok.querySelector('.om-stopka');
  if (!stopka) return;
  const por = [...stopka.querySelectorAll('.om-k')];
  const tiho = matchMedia('(prefers-reduced-motion: reduce)');
  let vidno = false, zanyato = false, nachalo = null;

  const img = stopka.querySelector('img[data-video]');
  let video = null;
  const rolik = () => {
    const sverhu = img && img.closest('.om-k') === por[0];
    if (!sverhu || !vidno || tiho.matches) { if (video) video.pause(); return; }
    if (!video) {
      video = document.createElement('video');
      video.muted = video.loop = video.playsInline = true;
      video.setAttribute('aria-hidden', 'true');
      video.src = 'https://cdn.kp-catalyst.ru/previews/elkina-sajt-2312/' + img.getAttribute('src').split('/').pop().replace('-m.webp', '.mp4');
      img.after(video);
    }
    video.play().catch(() => {});
  };
  const razlozhit = () => {
    por.forEach((k, i) => { k.style.setProperty('--i', Math.min(i, 4)); k.style.setProperty('--z', por.length - i); k.setAttribute('aria-hidden', i ? 'true' : 'false'); });
    rolik();
  };
  const dalshe = () => {
    if (zanyato) return;
    zanyato = true;
    const k = por[0];
    k.classList.add('om-uhodit');
    setTimeout(() => {
      por.push(por.shift());
      k.classList.remove('om-uhodit');
      zanyato = false;
      razlozhit();
    }, tiho.matches ? 0 : 280);
  };

  stopka.addEventListener('pointerdown', e => {
    if (e.button || !e.isPrimary || zanyato) return;
    nachalo = { x: e.clientX, id: e.pointerId, k: por[0] };
    stopka.setPointerCapture(e.pointerId);
    nachalo.k.classList.add('om-tyanut');
  });
  stopka.addEventListener('pointermove', e => {
    if (!nachalo || e.pointerId !== nachalo.id) return;
    const dx = e.clientX - nachalo.x;
    nachalo.k.style.setProperty('--dx', dx + 'px');
    nachalo.k.style.setProperty('--kr', dx / 22 + 'deg');
  });
  const otpustit = e => {
    if (!nachalo || e.pointerId !== nachalo.id) return;
    const dx = e.clientX - nachalo.x, k = nachalo.k;
    nachalo = null;
    k.classList.remove('om-tyanut');
    k.style.removeProperty('--dx'); k.style.removeProperty('--kr');
    if (e.type === 'pointerup' && (Math.abs(dx) < 8 || Math.abs(dx) > 60)) dalshe();
  };
  stopka.addEventListener('pointerup', otpustit);
  stopka.addEventListener('pointercancel', otpustit);
  blok.querySelector('.om-dalshe').addEventListener('click', dalshe);
  new IntersectionObserver(z => { vidno = z[0].isIntersecting; rolik(); }, { threshold: .4 }).observe(stopka);
  razlozhit();
})();
