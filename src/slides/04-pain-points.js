/* 04 · pain points: draw the dot field, open one row at a time on click */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const g = document.getElementById('m1-dots');
  const hits = new Set(['1-1', '3-2', '2-4']);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', 10 + x * 16); c.setAttribute('cy', 10 + y * 16); c.setAttribute('r', 3.2);
    c.setAttribute('class', 'dot' + (hits.has(`${x}-${y}`) ? ' hit' : ''));
    g.appendChild(c);
  }
  const rows = Deck.$$('.s04 .row');
  rows.forEach(r => r.addEventListener('click', () => {
    const open = !r.classList.contains('is-open');
    rows.forEach(o => { o.classList.remove('is-open'); o.setAttribute('aria-expanded', 'false'); });
    if (open) { r.classList.add('is-open'); r.setAttribute('aria-expanded', 'true'); }
  }));
})();
