/* 15 · four phases on a rising path; circle size suggests widening coverage; no dates */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('rm-svg');
  const mk = (n, a, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const C = [[270, 500, 40], [700, 450, 58], [1130, 400, 78], [1560, 350, 100]];
  const R = DECK.roadmap;
  for (let i = 0; i < 3; i++) {
    const [x0, y0, r0] = C[i], [x1, y1, r1] = C[i + 1];
    const a = Math.atan2(y1 - y0, x1 - x0);
    const sx = x0 + Math.cos(a) * (r0 + 10), sy = y0 + Math.sin(a) * (r0 + 10), ex = x1 - Math.cos(a) * (r1 + 10), ey = y1 - Math.sin(a) * (r1 + 10);
    mk('path', { d: `M${sx} ${sy}Q${(sx + ex) / 2} ${Math.min(sy, ey) - 26} ${ex} ${ey}`, class: 'path', pathLength: 1, 'data-s': i + 1, 'data-fx': 'draw', style: '--dur:900ms' });
  }
  C.forEach(([x, y, r], i) => {
    mk('circle', { cx: x, cy: y, r: r + 18, class: 'halo', 'data-s': i, 'data-fx': 'scale', style: '--d:350' });
    mk('circle', { cx: x, cy: y, r, class: 'ring p' + (i + 1), 'data-s': i, 'data-fx': 'scale', style: '--d:100' });
    mk('text', { x, y: y + 2, class: 'pn p' + (i + 1), 'font-size': Math.round(r * 0.95), 'data-s': i, 'data-fx': 'fade', style: '--d:350' }).textContent = i + 1;
  });
  document.getElementById('rm-phases').innerHTML = R.map((p, i) => {
    const [x, y, r] = C[i];
    return `<article class="ph" data-s="${i}" style="left:${x - 150}px;top:${y + r + 30}px;--d:${i ? 500 : 650}">
      <h3>${p.name}</h3>
      <ul>${p.milestones.map(m => `<li>${m}</li>`).join('')}</ul>
      <div class="gate"><b>Proposed gate before moving on</b>${p.gate}</div>
    </article>`;
  }).join('');
})();
