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

if (scaleHero) {
  const range = scaleHero.querySelector('#team-size');
  const number = scaleHero.querySelector('#team-number');
  const unit = scaleHero.querySelector('.scale-unit');
  const frames = [...scaleHero.querySelectorAll('[data-scale-frame]')];
  const offers = [...scaleHero.querySelectorAll('[data-min]')];
  const guestField = document.querySelector('#lead-guests');
  const format = new Intl.NumberFormat('ru-RU');
  const plural = new Intl.PluralRules('ru-RU');
  const words = {one: 'гость', few: 'гостя', many: 'гостей', other: 'гостей'};
  const minimum = Number(range.min);
  const maximum = Number(range.max);
  let selected = -1;
  let frameRequest = 0;
  let visible = true;
  let playing = !motionPreference.matches;
  let previousTime;
  let animation;
  let value = Number(range.value);
  let direction = -1;

  async function showFrame(index) {
    const request = ++frameRequest;
    await prepareFrame(frames[index]);
    if (request !== frameRequest) return;
    frames.forEach((frame, i) => {
      frame.hidden = i !== index;
      frame.classList.toggle('is-entering', i === index);
    });
  }

  function render(count) {
    const label = format.format(count);
    const word = words[plural.select(count)];
    number.textContent = label;
    unit.textContent = word;
    range.setAttribute('aria-valuetext', label + ' ' + word);
    range.style.setProperty('--progress', ((count - minimum) / (maximum - minimum) * 100) + '%');
    const index = offers.findLastIndex(offer => Number(offer.dataset.min) <= count);
    if (selected === index) return;
    selected = index;
    offers.forEach((offer, i) => { offer.hidden = i !== index; });
    if (frames[index].hidden) showFrame(index);
    else ++frameRequest;
  }

  function tick(time) {
    const elapsed = previousTime ? Math.min(time - previousTime, 65) : 0;
    previousTime = time;
    const speed = value > 1000 ? 102 : value > 150 ? 48 : 18;
    value += direction * speed * elapsed / 1000;
    if (value <= minimum || value >= maximum) {
      direction *= -1;
      value = Math.min(maximum, Math.max(minimum, value));
    }
    const next = Math.round(value);
    if (next !== Number(range.value)) {
      range.value = String(next);
      render(next);
    }
    animation = requestAnimationFrame(tick);
  }

  function updateAnimation() {
    cancelAnimationFrame(animation);
    previousTime = undefined;
    if (playing && visible && !document.hidden && !motionPreference.matches) {
      animation = requestAnimationFrame(tick);
    }
  }

  const reflectPause = toggleMotion(scaleHero.querySelector('.motion-toggle'), playing, enabled => {
    playing = enabled;
    updateAnimation();
  }, 'движение ползунка');

  function pause() {
    playing = false;
    reflectPause(false);
    updateAnimation();
  }

  range.addEventListener('pointerdown', pause);
  range.addEventListener('focus', pause);
  range.addEventListener('input', () => {
    pause();
    value = Number(range.value);
    render(value);
  });
  scaleHero.querySelector('.scale-cta').addEventListener('click', () => {
    pause();
    guestField.value = range.value;
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  }, {threshold: 0.15}).observe(scaleHero);
  document.addEventListener('visibilitychange', updateAnimation);
  motionPreference.addEventListener('change', updateAnimation);
  render(value);
  updateAnimation();
}
