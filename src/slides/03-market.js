/* 03 · market: the published consumption series stands on the datum as columns, its growth
   dimensioned like a drawing; step 2 lays every published tonnage on one 0-300 Mt scale. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const d = DECK.market, S = d.consumption.series;
  const mk = (p, n, a, txt) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; p.appendChild(e); return e; };
  const fmt = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // ---- columns on the datum (y = 640) ----
  const g = document.getElementById('m-chart');
  const BASE = 640, HMAX = 300, X0 = 1230, STEP = 140, W = 64;
  const max = Math.max(...S.map(s => s.v));
  const top = v => BASE - v / max * HMAX;
  S.forEach((s, i) => {
    const x = X0 + i * STEP, last = i === S.length - 1, y = top(s.v);
    mk(g, 'rect', { x: x - W / 2, y, width: W, height: BASE - y, class: 'col' + (last ? ' last' : ''), style: `--bd:${380 + i * 70 - i * i * 6}ms` });
    const v = mk(g, 'text', { x, y: y - 16, class: 'cv' + (last ? ' last' : ''), 'data-s': 0, 'data-role': 'deco', style: `--d:${900 + i * 60}` }, s.v.toFixed(2));
    mk(g, 'text', { x, y: BASE + 34, class: 'cy', 'data-s': 0, 'data-role': 'deco', style: '--d:500' }, s.fy.replace('-', '–'));
  });
  // growth dimension: from the first year's height to the last
  const y0 = top(S[0].v), y1 = top(max), DX = 1150;
  const growth = ((max / S[0].v - 1) * 100).toFixed(1);
  const draw = (dd, cls, delay, dur = 600) => mk(g, 'path', { d: dd, class: cls, pathLength: 1, 'data-s': 0, 'data-fx': 'draw', style: `--d:${delay};--dur:${dur}ms` });
  draw(`M${DX - 10} ${y0}H${X0 - W / 2 - 6}`, 'ext', 1250);
  draw(`M${DX - 10} ${y1}H${X0 + 4 * STEP - W / 2 - 6}`, 'ext', 1250, 900);
  draw(`M${DX} ${y0}V${y1}M${DX - 7} ${y0 + 7}l14 -14M${DX - 7} ${y1 + 7}l14 -14`, 'dim', 1500);
  mk(g, 'text', { x: DX - 18, y: (y0 + y1) / 2 + 2, class: 'dimt', 'data-s': 0, 'data-role': 'deco', style: '--d:1700' }, `+${growth}%`);
  mk(g, 'text', { x: DX - 18, y: (y0 + y1) / 2 + 26, class: 'dims', 'data-s': 0, 'data-role': 'deco', style: '--d:1760' }, `FY22 → FY26`);

  // ---- step 2: one scale, 0-300 Mt ----
  const sc = document.getElementById('m-scale');
  const defs = mk(sc, 'defs', {});
  const pat = mk(defs, 'pattern', { id: 'm-hatch', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
  mk(pat, 'line', { x1: 0, y1: 0, x2: 0, y2: 8, class: 'hl' });
  const SW = 1728, MAXT = 300, X = v => v / MAXT * SW, AY = 118;
  mk(sc, 'line', { x1: 0, x2: SW, y1: AY, y2: AY, class: 'trk' });
  for (let t = 0; t <= MAXT; t += 25) {
    const major = t % 100 === 0;
    mk(sc, 'line', { x1: X(t), x2: X(t), y1: AY, y2: AY + (major ? 14 : 7), class: 'tkm' });
    if (t === 0 || t === MAXT) mk(sc, 'text', { x: X(t), y: AY + 38, class: 'tkl', 'text-anchor': t ? 'end' : 'start' }, t ? '300 Mt' : '0');
  }
  const cons = max, prod = d.crudeProduction, cap = d.capacity, tgt = d.capacityTarget;
  mk(sc, 'rect', { x: 0, y: AY - 22, width: X(cap), height: 22, class: 'b-cap' });
  mk(sc, 'rect', { x: X(cap), y: AY - 22, width: X(tgt) - X(cap), height: 22, class: 'b-gap' });
  mk(sc, 'rect', { x: 0, y: AY - 14, width: X(cons), height: 14, class: 'b-cons' });
  mk(sc, 'line', { x1: X(prod), x2: X(prod), y1: AY - 34, y2: AY + 2, class: 'mk' });
  // labels: value in the display face, meaning beneath it
  const label = (x, v, l, cls, anchor = 'start', below = false) => {
    const y = below ? AY + 52 : 34;
    mk(sc, 'text', { x, y, class: 'lv ' + cls, 'text-anchor': anchor }, v);
    mk(sc, 'text', { x, y: y + 28, class: 'll ' + cls, 'text-anchor': anchor }, l);
  };
  label(X(cons) - 14, fmt(cons), 'consumed, FY 2025-26', 'c', 'end');
  label(X(prod) + 14, fmt(prod), 'crude steel produced, FY 2025-26', '', 'start', true);
  label(X(cap) + 14, String(cap), 'installed capacity, 2025-26', '');
  label(SW, String(tgt), 'policy target for 2030-31', 't', 'end');

  // hero count-up
  const hero = document.getElementById('m-hero');
  Deck.hook(3, {
    enter(e) { e.instant ? hero.textContent = fmt(max) : (hero.textContent = '0.00', Deck.later(() => Deck.countUp(hero, max, { decimals: 2, dur: 1500 }), 300)); },
    final() { hero.textContent = fmt(max); },
  });
})();
