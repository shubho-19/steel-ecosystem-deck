/* 11 · journey beam: six steps the platform facilitates, then the stages that stay between the parties */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('jn-svg');
  const mk = (n, a, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const Y = 580;
  const P = [['Discover', 'search', 'Search or browse suppliers'], ['Specify', 'file-text', 'Turn a need into a structured requirement'], ['Match', 'sparkles', 'Ranked shortlist with reasons'], ['Connect', 'handshake', 'Introduce buyer and seller'], ['Quote', 'file-search', 'Receive comparable quotations'], ['Decide', 'circle-check', 'The buyer chooses']];
  const E = [['Negotiate', 'scale', 'Price and terms'], ['Contract', 'file-text', 'Agreed directly'], ['Pay', 'banknote', 'Handled by the parties'], ['Deliver', 'truck', 'Arranged by the seller'], ['Resolve issues', 'shield', 'Between the parties']];
  const px = i => 190 + i * 160, ex = j => 1220 + j * 138, JOINT = 1100;
  mk('path', { d: `M130 ${Y}L${px(5) + 60}`.replace(/L(\d+)$/, `L$1 ${Y}`), class: 'beam', pathLength: 1, 'data-s': 0, 'data-fx': 'draw', style: '--d:300;--dur:1700ms' });
  mk('path', { d: `M${JOINT + 30} ${Y}L1830 ${Y}`, class: 'beam2', 'data-s': 1, 'data-fx': 'fade', style: '--d:700' });
  mk('circle', { cx: JOINT, cy: Y, r: 14, class: 'joint', 'data-s': 1, 'data-fx': 'scale', style: '--d:200' });
  mk('path', { d: `M${px(0) - 60} 458V446H${px(5) + 60}V458`, class: 'brk', pathLength: 1, 'data-s': 0, 'data-fx': 'draw', style: '--d:1400;--dur:900ms' });
  mk('path', { d: `M${ex(0) - 60} 458V446H${ex(4) + 60}V458`, class: 'brk2', 'data-s': 1, 'data-fx': 'fade', style: '--d:800' });
  const tok = mk('circle', { cx: 130, cy: Y, r: 9, class: 'tok', opacity: 0 });
  const nodes = document.getElementById('jn-nodes');
  const icon = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  P.forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'nd'; d.setAttribute('data-s', 0); d.setAttribute('data-fx', 'scale');
    d.style.cssText = `left:${px(i)}px;top:${Y - 42}px;--d:${450 + i * 230}`;
    d.innerHTML = `<div class="c">${icon(p[1])}</div><b>${p[0]}</b><span>${p[2]}</span>`; nodes.appendChild(d);
  });
  E.forEach((p, j) => {
    const d = document.createElement('div'); d.className = 'nd ext'; d.setAttribute('data-s', 1); d.setAttribute('data-fx', 'fade');
    d.style.cssText = `left:${ex(j)}px;top:${Y - 42}px;--d:${900 + j * 140}`;
    d.innerHTML = `<div class="c">${icon(p[1])}</div><b>${p[0]}</b><span>${p[2]}</span>`; nodes.appendChild(d);
  });
  // one token travels the facilitated stretch once, to show the direction of the flow
  let raf = 0;
  function run() {
    cancelAnimationFrame(raf); if (Deck.reduced()) { tok.setAttribute('opacity', 0); return; }
    const x0 = 130, x1 = px(5), t0 = performance.now() + 700, dur = 2600;
    const f = now => { const t = (now - t0) / dur; if (t < 0) { raf = requestAnimationFrame(f); return; } if (t > 1) { tok.setAttribute('opacity', 0); return; }
      const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; tok.setAttribute('cx', x0 + (x1 - x0) * e); tok.setAttribute('opacity', Math.min(1, t * 8, (1 - t) * 8)); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
  }
  Deck.hook(11, { enter(e) { if (!e.instant) run(); }, reset() { cancelAnimationFrame(raf); tok.setAttribute('opacity', 0); }, final() { cancelAnimationFrame(raf); tok.setAttribute('opacity', 0); } });
})();
