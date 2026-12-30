const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const objectHero = document.querySelector('.object-hero');
const scaleHero = document.querySelector('.scale-hero');

function toggleMotion(button, playing, onToggle, label) {
  const render = () => {
    button.setAttribute('aria-pressed', String(!playing));
    button.setAttribute('aria-label', (playing ? 'Приостановить ' : 'Возобновить ') + label);
    button.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
  };
  button.addEventListener('click', () => {
    playing = !playing;
    render();
    onToggle(playing);
  });
  render();
  return (enabled) => { playing = enabled; render(); };
}

function prepareFrame(frame) {
  const template = frame.querySelector('template');
  if (template) {
    const photo = template.content.firstElementChild.cloneNode(true);
    photo.loading = 'eager';
    template.replaceWith(photo);
  }
  return frame.querySelector('img').decode().catch(() => {});
}

if (objectHero) {
  const frames = [...objectHero.querySelectorAll('[data-object-frame]')];
  const buttons = [...objectHero.querySelectorAll('[data-object]')];
  let index = 0;
  let request = 0;
  let timer;
  let playing = !motionPreference.matches;
  let visible = true;
  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible || document.hidden || motionPreference.matches) return;
    timer = setTimeout(() => show((index + 1) % frames.length), 3000);
  }
  async function show(next) {
    const id = ++request;
    await prepareFrame(frames[next]);
    if (id !== request) return;
    index = next;
    frames.forEach((frame, i) => {
      frame.hidden = i !== next;
      frame.classList.toggle('is-entering', i === next);
      buttons[i].setAttribute('aria-pressed', String(i === next));
    });
    schedule();
  }
  const reflectPause = toggleMotion(objectHero.querySelector('.motion-toggle'), playing, (enabled) => {
    playing = enabled;
    objectHero.toggleAttribute('data-paused', !enabled);
    schedule();
  }, 'смену фотографий');
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    playing = false;
    reflectPause(false);
    objectHero.setAttribute('data-paused', '');
    show(i);
  }));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, {threshold:0.15}).observe(objectHero);
  document.addEventListener('visibilitychange', schedule);
  motionPreference.addEventListener('change', schedule);
  schedule();
}
