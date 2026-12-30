const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const objectHero = document.querySelector('.object-hero');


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
    (photo.matches('img') ? photo : photo.querySelector('img')).loading = 'eager';
    template.replaceWith(photo);
  }
  const img = frame.querySelector('img');
  loadProjectPhoto(img);
  return img.decode().catch(() => {});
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
    objectHero.querySelector('#object-verb').textContent = next === 0 ? 'Это приготовила' : 'Это построила';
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

const availableCounts = [
  ...Array.from({length: 10}, (_, index) => (index + 1) * 50),
  ...Array.from({length: 25}, (_, index) => (index + 6) * 100),
];
const formatGuests = new Intl.NumberFormat('ru-RU');
const pluralGuests = new Intl.PluralRules('ru-RU');
const guestWords = {one: 'гость', few: 'гостя', many: 'гостей', other: 'гостей'};

document.querySelectorAll('.scale-hero').forEach((picker) => {
  const range = picker.querySelector('#team-size');
  const number = picker.querySelector('#team-number');
  const unit = picker.querySelector('.scale-unit');
  const frames = [...picker.querySelectorAll('[data-scale-frame]')];
  const offers = [...picker.querySelectorAll('[data-min]')];
  const guestField = document.querySelector('#lead-guests');
  let selected = -1;
  let revision = 0;

  async function render() {
    const position = range.valueAsNumber;
    const count = availableCounts[position];
    const label = formatGuests.format(count);
    const word = guestWords[pluralGuests.select(count)];
    number.textContent = label;
    unit.textContent = word;
    range.setAttribute('aria-valuetext', label + ' ' + word);
    range.style.setProperty('--progress', (position / Number(range.max) * 100) + '%');
    const index = offers.findLastIndex((offer) => Number(offer.dataset.min) <= count);
    if (selected === index) return;
    selected = index;
    offers.forEach((offer,i) => { offer.hidden = i !== index; });
    const request = ++revision;
    if (!frames[index].hidden) return;
    await prepareFrame(frames[index]);
    if (request !== revision) return;
    frames.forEach((frame,i) => {
      frame.hidden = i !== index;
      frame.classList.toggle('is-entering', i === index);
    });
  }

  range.addEventListener('input', render);
  picker.querySelector('.scale-cta').addEventListener('click', () => {
    guestField.value = String(availableCounts[range.valueAsNumber]);
    guestField.closest('.guest-entry').hidden = false;
  });
  render();
});
