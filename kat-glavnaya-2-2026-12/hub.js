const links = [...document.querySelectorAll('[data-view]')];
const preview = document.querySelector('iframe');
const direct = document.querySelector('#direct');
function select(link) {
  links.forEach(other => other.toggleAttribute('aria-current', other === link));
  link.setAttribute('aria-current', 'true');
  direct.href = link.href;
  history.replaceState(null, '', '#' + link.dataset.view);
}
for (const link of links) link.addEventListener('click', () => select(link));
const fromHash = links.find(link => '#' + link.dataset.view === location.hash);
if (fromHash) {
  preview.src = fromHash.href;
  select(fromHash);
}
