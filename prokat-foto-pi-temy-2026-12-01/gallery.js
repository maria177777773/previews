const viewer = document.querySelector('.viewer');
const photo = viewer.querySelector('img');
const original = viewer.querySelector('.source');
const vcap = viewer.querySelector('.vcap');
const cards = Array.from(document.querySelectorAll('.thumb'));
let current = 0;
let opener;

function display(index) {
  current = (index + cards.length) % cards.length;
  const card = cards[current];
  photo.src = card.href;
  photo.alt = card.querySelector('img').alt;
  original.href = card.dataset.source;
  vcap.textContent = '№' + card.dataset.num + '. ' + card.dataset.cap + (card.dataset.date ? ', ' + card.dataset.date : '');
}

cards.forEach((card, index) => {
  card.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = card;
    display(index);
    viewer.showModal();
  });
});

viewer.querySelector('.prev').addEventListener('click', () => display(current - 1));
viewer.querySelector('.next').addEventListener('click', () => display(current + 1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    display(current + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
viewer.addEventListener('close', () => opener?.focus());
viewer.addEventListener('keydown', event => { if (event.key === 'Escape') viewer.close(); });
