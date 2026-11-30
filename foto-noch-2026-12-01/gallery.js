const cards = Array.from(document.querySelectorAll('.frame'));
const dialog = document.querySelector('dialog');
const photo = dialog.querySelector('img');
const caption = dialog.querySelector('figcaption');
let current = 0;
let opener;

function render(index) {
  current = (index + cards.length) % cards.length;
  const card = cards[current];
  photo.src = card.href;
  photo.alt = card.querySelector('img').alt;
  caption.textContent = card.closest('figure').querySelector('figcaption').textContent;
}
cards.forEach((card, index) => {
  card.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = card;
    render(index);
    dialog.showModal();
  });
});
dialog.querySelector('.previous').addEventListener('click', () => render(current - 1));
dialog.querySelector('.next').addEventListener('click', () => render(current + 1));
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    render(current + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
dialog.addEventListener('close', () => {
  photo.removeAttribute('src');
  opener?.focus();
});
