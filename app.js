const finishes = {
  obsidian: {name: 'Obsidian', color: '#2b2b2e'}, mist: {name: 'Mist', color: '#c9c6bf'},
  garnet: {name: 'Garnet', color: '#5b1420'}, slate: {name: 'Slate', color: '#3d4a52'}
};
const swatches = [...document.querySelectorAll('[data-finish]')];
function chooseFinish(key) {
  if (!finishes[key]) return;
  const item = finishes[key];
  document.documentElement.style.setProperty('--finish', item.color);
  for (const button of swatches) button.setAttribute('aria-pressed', String(button.dataset.finish === key));
  document.querySelector('#finish-name').textContent = item.name;
  document.querySelector('#summary-finish').textContent = item.name;
}
for (const button of swatches) button.addEventListener('click', () => chooseFinish(button.dataset.finish));
const frameButtons = [...document.querySelectorAll('button[data-frame]')];
for (const button of frameButtons) button.addEventListener('click', () => {
  const frame = button.dataset.frame;
  document.querySelector('#sample').dataset.frame = frame;
  document.querySelector('#sample').setAttribute('aria-label', `Abstract geometrical art, ${frame} framing`);
  document.querySelector('#frame-name').textContent = frame.toUpperCase();
  for (const b of frameButtons) b.setAttribute('aria-pressed', String(b === button));
});
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector('.display-scroll');
let ticking = false;
function updateDisplay() {
  const rect = stage.getBoundingClientRect();
  const range = Math.max(1, rect.height - innerHeight + 64);
  const progress = reduced.matches ? 1 : Math.min(1, Math.max(0, (64 - rect.top) / range));
  const value = Math.round(progress * 100);
  document.querySelector('#dim').style.opacity = String(.9 * (1 - progress));
  document.querySelector('#reveal-bar').style.width = `${value}%`;
  document.querySelector('#reveal-value').textContent = `${value}%`;
  ticking = false;
}
function requestUpdate() { if (!ticking) { ticking = true; requestAnimationFrame(updateDisplay); } }
addEventListener('scroll', requestUpdate, {passive:true}); addEventListener('resize', requestUpdate); reduced.addEventListener('change', requestUpdate); updateDisplay();
