/* 05 · ecosystem as a structure: the AI layer is a beam carried by its two supports
   (buyers and sellers). Flows hang above it, partners below. Selecting a participant
   traces its load path across the beam to its counterpart, with a single pulse. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const E = DECK.ecosystem, H = E.hub;
  const slide = () => Deck.slides[4];
  const mk = (p, n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const draw = (p, d, cls, delay, dur, extra = {}) => mk(p, 'path', { d, class: cls, pathLength: 1, 'data-s': 0, 'data-fx': 'draw', style: `--d:${delay};--dur:${dur}ms`, ...extra });
  const under = document.getElementById('eco-under'), beam = document.getElementById('eco-beam'), lines = document.getElementById('eco-lines');
  const nodesEl = document.getElementById('eco-nodes'), pulse = document.getElementById('eco-pulse'), read = document.getElementById('eco-read');
  const byId = Object.fromEntries(E.nodes.map(n => [n.id, n]));
  const F = DECK.focus;
  document.getElementById('eco-focus').innerHTML = `<b>Proposed initial focus · ${F.region}</b>${F.short}.`;
  const TOP = H.y - 32, BOT = H.y + 32;   // beam flanges; BOT is the datum
  let selected = null, raf = 0;

  // ---- beam: drawn from its left support to its right, then its web is hatched ----
  mk(beam, 'rect', { x: H.x0, y: TOP, width: H.x1 - H.x0, height: BOT - TOP, class: 'beam-fill', 'data-s': 0, 'data-fx': 'fade', style: '--d:300' });
  mk(beam, 'rect', { x: H.x0, y: TOP, width: H.x1 - H.x0, height: BOT - TOP, class: 'beam-h', 'data-s': 0, 'data-fx': 'fade', style: '--d:900' });
  [TOP, BOT].forEach(y => draw(beam, `M${H.x0} ${y}H${H.x1}`, 'flange', 120, 900));
  [H.x0, H.x1].forEach(x => draw(beam, `M${x} ${TOP}V${BOT}`, 'flange', 960, 200));
  // web stiffeners where members frame in
  E.nodes.filter(n => n.kind !== 'party').forEach((n, i) => draw(beam, `M${n.x} ${TOP}V${BOT}`, 'stiff', 900 + i * 40, 200));

  // ---- supports: pin under buyers, roller under sellers, both on hatched ground ----
  const support = (x, roller, delay, id) => {
    const y = BOT;
    draw(under, `M${x} ${y}L${x - 22} ${y + 36}H${x + 22}Z`, 'sup', delay, 420, { 'data-id': id });
    if (roller) [-12, 0, 12].forEach(o => mk(under, 'circle', { cx: x + o, cy: y + 42, r: 5, class: 'sup', 'data-id': id, 'data-s': 0, 'data-fx': 'fade', style: `--d:${delay + 300}` }));
    const gy = y + (roller ? 50 : 38);
    draw(under, `M${x - 40} ${gy}H${x + 40}` + [...Array(6)].map((_, k) => `M${x - 36 + k * 14} ${gy}l-10 12`).join(''), 'gnd', delay + 260, 300);
  };

  // ---- members, joints and labels ----
  const order = { buyers: 0, sellers: 1, tenders: 2, projects: 3, finance: 4, logistics: 5, services: 6 };
  E.nodes.forEach(n => {
    const o = order[n.id], delay = 1000 + [0, 60, 140, 190, 260, 300, 330][o];
    let path = null;
    if (n.kind === 'party') support(n.x, n.id === 'sellers', 1000 + o * 60, n.id);
    else if (n.kind === 'flow') draw(lines, `M${n.x} ${TOP}V${n.y + 12}`, 'spoke flow', delay, 520, { 'data-id': n.id });
    // partners are proposed, so drawn as hidden (dashed) members that fade rather than draw
    else mk(lines, 'path', { d: `M${n.x} ${BOT}V${n.y - 12}`, class: 'spoke partner', 'data-id': n.id, 'data-s': 0, 'data-fx': 'fade', style: `--d:${delay}` });
    const b = document.createElement('button');
    b.className = `node ${n.kind}`; b.dataset.id = n.id;
    // joint centred on n.y (flows: label above the joint; partners: below). Parties: label under the support.
    b.style.left = n.x + 'px';
    // later-expansion participants carry a "Later" tag (flows stack it above the label, so lift them by its height)
    const later = n.phase === 'later', tag = later ? '<em class="ftag ftag--later">Later</em>' : '';
    b.style.top = (n.kind === 'party' ? BOT + 84 : n.kind === 'flow' ? n.y - 60 - (later ? 36 : 0) : n.y - 16) + 'px';
    b.setAttribute('data-s', 0); b.setAttribute('data-fx', 'fade'); b.style.setProperty('--d', delay + 380);
    b.setAttribute('aria-label', `${n.label}${later ? ', later expansion' : ''}: ${n.gets}`);
    b.innerHTML = n.kind === 'party' ? `<span>${n.label}</span>` : `<i class="j"></i><span>${n.label}</span>${tag}`;
    b.addEventListener('mouseenter', () => select(n.id));
    b.addEventListener('focus', () => select(n.id));
    b.addEventListener('click', () => select(n.id));
    nodesEl.appendChild(b);
  });

  // ---- selection: one load path, node → beam → counterpart ----
  const attach = n => n.kind === 'party' ? [n.x, H.y] : [n.x, n.kind === 'flow' ? TOP : BOT];
  function clear() {
    Deck.$$('.node', slide()).forEach(el => el.classList.remove('sel', 'pair'));
    Deck.$$('.spoke, .sup', slide()).forEach(el => el.classList.remove('hot'));
    slide().classList.remove('has-sel');
    cancelAnimationFrame(raf); pulse.setAttribute('opacity', 0);
  }
  function select(id) {
    if (selected === id) return;
    selected = id; clear();
    const n = byId[id], pair = byId[n.pair];
    slide().classList.add('has-sel');
    Deck.$$('.node', slide()).forEach(el => { if (el.dataset.id === id) el.classList.add('sel'); if (el.dataset.id === pair.id) el.classList.add('pair'); });
    Deck.$$('.spoke, .sup', slide()).forEach(el => { if (el.dataset.id === id || el.dataset.id === pair.id) el.classList.add('hot'); });
    read.querySelector('.rd-empty').hidden = true;
    const body = read.querySelector('.rd-body'); body.hidden = false;
    body.style.animation = 'none'; void body.offsetWidth; body.style.animation = '';
    read.querySelector('.rd-name').innerHTML = `${n.label} <span class="ftag ${n.phase === 'later' ? 'ftag--later">Later expansion' : 'ftag--now">Initial focus'}</span>`;
    read.querySelector('.rd-gets').textContent = n.gets;
    read.querySelector('.rd-brings').textContent = n.brings + ' Counterpart: ' + pair.label + '.';
    const a = attach(n), b = attach(pair);
    const start = n.kind === 'party' ? a : [n.x, n.y], end = pair.kind === 'party' ? b : [pair.x, pair.y];
    if (!Deck.reduced()) travel([start, a, [a[0], H.y], [b[0], H.y], b, end]);
  }
  function travel(pts) {
    pts = pts.filter((p, i) => !i || p[0] !== pts[i - 1][0] || p[1] !== pts[i - 1][1]);
    const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = lens.reduce((s, l) => s + l, 0), dur = Math.min(1500, 500 + total * 0.6), t0 = performance.now();
    pulse.setAttribute('opacity', 1);
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      let d = e * total, k = 0;
      while (k < lens.length - 1 && d > lens[k]) { d -= lens[k]; k++; }
      const A = pts[k], B = pts[k + 1], f = lens[k] ? d / lens[k] : 0;
      pulse.setAttribute('cx', A[0] + (B[0] - A[0]) * f); pulse.setAttribute('cy', A[1] + (B[1] - A[1]) * f);
      if (p < 1) raf = requestAnimationFrame(step); else pulse.setAttribute('opacity', 0);
    };
    raf = requestAnimationFrame(step);
  }
  Deck.hook(5, {
    reset() { selected = null; clear(); read.querySelector('.rd-empty').hidden = false; read.querySelector('.rd-body').hidden = true; },
    final() { select('buyers'); },
  });
})();
