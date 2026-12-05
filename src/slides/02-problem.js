/* 02 · links from the hub to each chip, computed from the chips' unified positions */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const slide = () => Deck.slides[1];
  function layoutLinks() {
    const g = document.getElementById('p-links');
    g.innerHTML = '';
    const hub = [532, 400];
    Deck.$$('.frag', slide()).forEach((c, i) => {
      const cs = getComputedStyle(c);
      const bx = parseFloat(cs.getPropertyValue('--bx')), by = parseFloat(cs.getPropertyValue('--by'));
      const left = bx + 170 < hub[0];                       // chip is left of the hub
      const x = left ? bx + c.offsetWidth : bx;             // chip edge facing the hub
      const y = by + c.offsetHeight / 2;
      const sx = hub[0] + (left ? -100 : 100), sy = hub[1];
      const mx = (sx + x) / 2;
      const e = document.createElementNS(NS, 'path');
      e.setAttribute('d', `M${sx} ${sy} C ${mx} ${sy}, ${mx} ${y}, ${x} ${y}`);
      e.setAttribute('pathLength', 1);
      e.setAttribute('data-s', 1); e.setAttribute('data-fx', 'draw');
      e.style.setProperty('--d', 350 + i * 90); e.style.setProperty('--dur', '700ms');
      g.appendChild(e);
    });
  }
  // step 0: straight links between the threads in reading order, each broken in the middle
  function layoutChain() {
    const g = document.getElementById('p-chain');
    g.innerHTML = '';
    const cards = Deck.$$('.frag', slide());
    const ctr = c => { const cs = getComputedStyle(c); return [parseFloat(cs.getPropertyValue('--ax')) + c.offsetWidth / 2, parseFloat(cs.getPropertyValue('--ay')) + c.offsetHeight / 2]; };
    const order = [0, 1, 3, 4, 2].map(i => ctr(cards[i]));
    for (let i = 0; i < order.length - 1; i++) {
      const [ax, ay] = order[i], [bx, by] = order[i + 1];
      const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, nx = -uy, ny = ux;
      const mx = (ax + bx) / 2, my = (ay + by) / 2, gap = 14;
      const p1 = [mx - ux * gap, my - uy * gap], p2 = [mx + ux * gap, my + uy * gap];
      const f = v => v.toFixed(1);
      const add = (d, cls, delay, dur) => {
        const e = document.createElementNS(NS, 'path');
        e.setAttribute('d', d); e.setAttribute('class', cls); e.setAttribute('pathLength', 1);
        e.setAttribute('data-s', 0); e.setAttribute('data-h', 1); e.setAttribute('data-fx', 'draw');
        e.style.setProperty('--d', delay); e.style.setProperty('--dur', dur + 'ms');
        g.appendChild(e);
      };
      const d = 700 + i * 120;
      add(`M${f(ax)} ${f(ay)}L${f(p1[0])} ${f(p1[1])}M${f(bx)} ${f(by)}L${f(p2[0])} ${f(p2[1])}`, '', d, 520);
      // break marks: two short slashes across the gap
      add([p1, p2].map(([x, y]) => `M${f(x - nx * 9 + ux * 4)} ${f(y - ny * 9 + uy * 4)}L${f(x + nx * 9 - ux * 4)} ${f(y + ny * 9 - uy * 4)}`).join(''), 'brk', d + 420, 220);
    }
  }
  layoutChain();
  const sync = () => slide().querySelectorAll('#p-links [data-s]').forEach(e => e.classList.toggle('on', Deck.state.step >= 1));
  Deck.hook(2, { enter() { layoutLinks(); sync(); }, final: layoutLinks });
})();
