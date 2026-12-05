/* 01 · cover: a PEB warehouse frame in axonometric, drawn in erection order, explorable.
   World units: X = span, Y = length, Z = height; the drawing is fitted into a box on the slide.
   Each component type is its own <g class="part">. A matching hit layer (the same geometry,
   stroked wide and transparent) sits on top; hovering, focusing or tapping a component turns it
   teal and reveals one leader-line label. Drawing, hits and labels share one floating group,
   so nothing drifts out of alignment while the structure idles. */
//   PEB(root, { box, clad, interactive, hook }) is reused by the closing slide (more bays clad, no hotspots).
window.PEB = (root, o = {}) => {
  const NS = 'http://www.w3.org/2000/svg';
  const slide = root.closest('.slide');
  root.classList.add('peb');
  const mk = (p, n, a, txt) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; p.appendChild(e); return e; };

  const AX = [0.5, 0.4], AY = [0.92, -0.34];
  const proj = ([x, y, z]) => [x * AX[0] + y * AY[0], x * AX[1] + y * AY[1] - z];
  const S = 400, L = 840, H = 250, R = 64, NF = 8, B = L / (NF - 1), C = S / 2;
  const d0 = 10, d1 = 24, hk = 30, rd = 14;
  const roofZ = x => H + R * (x <= C ? x / C : (S - x) / C);

  // ---- geometry, by part ----
  const prims = [];                                   // { part, pts, cls, d, dur, op, closed, fx }
  const add = (part, pts, cls, d, o = {}) => prims.push({ part, pts, cls, d, ...o });
  const seg = (part, a, b, cls, d, o) => add(part, [a, b], cls, d, o);
  const depth = j => Math.max(.4, 1 - j * .085);      // frames fade with distance

  // setting out: just the two grid lines and the braced bay's footprint, tinted
  seg('grid', [0, -60, 0], [0, L + 30, 0], 'grid', 200, { dur: 900 });
  seg('grid', [S, -60, 0], [S, L + 30, 0], 'grid', 240, { dur: 900 });
  add('grid', [[0, B, 0], [S, B, 0], [S, 2 * B, 0], [0, 2 * B, 0]], 'bay', 1900, { closed: true, fx: 'fade' });
  // far-side girts sit behind everything
  [85, 170].forEach((z, k) => seg('girts', [0, 0, z], [0, L, z], 'sec', 1500 + k * 40, { op: .45, dur: 700 }));
  for (let j = 0; j < NF; j++) {
    const y = j * B, op = depth(j), d = 600 + j * 85;
    const colL = [[0, y, 0], [0, y, H], [d1, y, H - hk], [d0, y, 0]];
    const rafL = [[0, y, H], [C, y, H + R], [C, y, H + R - rd], [d1, y, H - hk]];
    const m = p => [S - p[0], p[1], p[2]];
    [[0, 'L'], [S - 10, 'R']].forEach(([x], s) => add('baseplates', [[x - 9, y - 12, 0], [x + 19, y - 12, 0], [x + 19, y + 12, 0], [x - 9, y + 12, 0]], 'bp', 480 + j * 30 + s * 20, { closed: true, op }));
    add('columns', colL, 'pri', d, { closed: true, op, dur: 620 });
    add('columns', colL.map(m), 'pri', d + 30, { closed: true, op, dur: 620 });
    add('rafters', rafL, 'pri', d + 300, { closed: true, op, dur: 560 });
    add('rafters', rafL.map(m), 'pri', d + 330, { closed: true, op, dur: 560 });
    // haunch: the bolted end-plate where column meets rafter
    [[0, 1], [S, -1]].forEach(([x, s]) => add('haunch', [[x, y, H], [x + s * d1, y, H - hk]], 'hp', d + 600, { op, dur: 200 }));
  }
  seg('eave', [0, 0, H], [0, L, H], 'sec', 1420, { dur: 800, op: .7 });
  seg('eave', [S, 0, H], [S, L, H], 'sec', 1440, { dur: 800 });
  seg('eave', [C, 0, H + R], [C, L, H + R], 'sec', 1460, { dur: 800, op: .85 });
  [.25, .5, .75].forEach((f, k) => {
    seg('purlins', [f * C, 0, H + R * f + 3], [f * C, L, H + R * f + 3], 'sec', 1520 + k * 50, { op: .55, dur: 760 });
    seg('purlins', [S - f * C, 0, H + R * f + 3], [S - f * C, L, H + R * f + 3], 'sec', 1540 + k * 50, { op: .75, dur: 760 });
  });
  [85, 170].forEach((z, k) => seg('girts', [S, 0, z], [S, L, z], 'sec', 1600 + k * 40, { dur: 760, op: .75 }));
  // the one highlighted bay: roof and near-wall bracing
  const y1 = B, y2 = 2 * B;
  [[S, C], [0, C]].forEach(([xe, xr], i) => { seg('bracing', [xe, y1, H], [xr, y2, H + R], 'sel', 1950 + i * 60, { dur: 420 }); seg('bracing', [xe, y2, H], [xr, y1, H + R], 'sel', 1980 + i * 60, { dur: 420 }); });
  seg('bracing', [S, y1, 0], [S, y2, H], 'sel', 2070, { dur: 420 }); seg('bracing', [S, y2, 0], [S, y1, H], 'sel', 2100, { dur: 420 });
  // cladding closes the two far bays; each face shaded by its orientation
  const yc = L - (o.clad || 2) * B;
  add('cladding', [[0, yc, H], [0, L, H], [C, L, H + R], [C, yc, H + R]], 'clad-far', 2200, { closed: true, fx: 'fade' });
  add('cladding', [[C, yc, H + R], [C, L, H + R], [S, L, H], [S, yc, H]], 'clad-roof', 2220, { closed: true, fx: 'fade' });
  add('cladding', [[S, yc, 0], [S, L, 0], [S, L, H], [S, yc, H]], 'clad-wall', 2180, { closed: true, fx: 'fade' });
  for (let y = yc + 15; y < L; y += 15) {
    seg('cladding', [C, y, H + R], [S, y, H], 'rib', 2260, { fx: 'fade' });
    seg('cladding', [S, y, 0], [S, y, H], 'rib', 2240, { fx: 'fade' });
  }

  // ---- labels: one per interactive part, anchored on the front bays, leader run into clear space ----
  const TOPY = 196;
  const PARTS = [   // top of the list = top of the hit stack
    { id: 'haunch', name: 'Haunch connection', at: [12, 0, H - 15], e: [-74, -86], run: -28 },
    { id: 'baseplates', name: 'Base plates', at: [S + 5, 0, 0], e: [34, 44], run: 28 },
    { id: 'bracing', name: 'Roof and wall bracing', at: [C + 70, (y1 + y2) / 2, roofZ(C + 70)], toY: TOPY, run: 28 },
    { id: 'eave', name: 'Eave struts and ridge', at: [S, L * .42, H], toY: TOPY, run: 28 },
    { id: 'purlins', name: 'Purlins', at: [.5 * C, L * .58, H + R * .5 + 3], toY: TOPY, run: 28 },
    { id: 'girts', name: 'Wall girts', at: [S, L * .3, 85], e: [46, 150], run: 28 },
    { id: 'rafters', name: 'Rafters', at: [C * .55, 0, roofZ(C * .55) - 6], e: [-60, -120], run: -28 },
    { id: 'columns', name: 'Primary columns', at: [5, 0, H * .45], e: [-70, -40], run: -28 },
  ];

  // ---- fit into the composition box (bottom-right anchored, bleeds just past the edge) ----
  const box = o.box || [800, 220, 1932, 948];
  let x0 = Infinity, ya = Infinity, x1 = -Infinity, yb = -Infinity;
  prims.flatMap(p => p.pts).map(proj).forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); ya = Math.min(ya, y); yb = Math.max(yb, y); });
  const k = Math.min((box[2] - box[0]) / (x1 - x0), (box[3] - box[1]) / (yb - ya));
  const ox = box[2] - x1 * k, oy = box[3] - yb * k;
  const P = p => { const [x, y] = proj(p); return [+(ox + x * k).toFixed(1), +(oy + y * k).toFixed(1)]; };
  const dOf = p => 'M' + p.pts.map(q => P(q).join(' ')).join('L') + (p.closed ? 'Z' : '');

  // ---- render: float > drawing parts, hit layer, labels ----
  const float = mk(root, 'g', { class: 'float' });
  const draw = mk(float, 'g', { class: 'drawing' });
  const groups = {};
  const group = id => groups[id] || (groups[id] = mk(draw, 'g', { class: 'part', 'data-part': id }));
  ['grid', 'girts', 'baseplates', 'columns', 'rafters', 'haunch', 'eave', 'purlins', 'bracing', 'cladding'].forEach(group);
  prims.forEach(p => {
    const fx = p.fx || 'draw';
    mk(group(p.part), 'path', { d: dOf(p), class: p.cls, 'stroke-opacity': p.op, 'fill-opacity': p.op, pathLength: fx === 'draw' ? 1 : null, 'data-s': 0, 'data-fx': fx, style: `--d:${p.d};--dur:${p.dur || 600}ms` });
  });

  if (!o.interactive) return;
  const hits = mk(float, 'g', { class: 'hits' });
  const tags = mk(float, 'g', { class: 'tags' });
  [...PARTS].reverse().forEach(part => {
    const h = mk(hits, 'g', { class: 'hit', 'data-part': part.id, tabindex: 0, role: 'button', 'aria-label': part.name });
    prims.filter(p => p.part === part.id).forEach(p => mk(h, 'path', { d: dOf(p), class: p.closed ? 'hit-a' : 'hit-s' }));
    if (part.id === 'haunch') prims.filter(p => p.part === 'haunch').forEach(p => { const [x, y] = P(p.pts[0]); mk(h, 'circle', { cx: x, cy: y, r: 14, class: 'hit-a' }); });
    // label: dot on the component, leader, mono name
    const [ax, ay] = P(part.at);
    let pts;
    if (part.toY) pts = [[ax, ay], [ax, part.toY], [ax + part.run, part.toY]];
    else { const ex = ax + part.e[0], ey = ay + part.e[1]; pts = [[ax, ay], [ex, ey], [ex + part.run, ey]]; }
    const end = pts.at(-1), right = part.run > 0;
    const t = mk(tags, 'g', { class: 'tag', 'data-part': part.id, 'aria-hidden': 'true' });
    mk(t, 'path', { d: 'M' + pts.map(q => q.join(' ')).join('L'), class: 'ldr', pathLength: 1 });
    mk(t, 'circle', { cx: ax, cy: ay, r: 3, class: 'ldr-d' });
    mk(t, 'text', { x: end[0] + (right ? 10 : -10), y: end[1] + 4.5, class: 'ann', 'text-anchor': right ? 'start' : 'end' }, part.name);
  });

  // ---- interaction: hover (mouse), focus (keyboard), tap (touch) ----
  let active = null, leaveT = 0;
  const show = id => {
    clearTimeout(leaveT);
    if (active === id) return;
    active = id;
    slide.classList.toggle('exploring', !!id);
    Deck.$$('[data-part]', root).forEach(el => el.classList.toggle('hot', el.dataset.part === id));
  };
  const hide = (delay = 90) => { clearTimeout(leaveT); leaveT = setTimeout(() => show(null), delay); };
  Deck.$$('.hit', hits).forEach(h => {
    const id = h.dataset.part;
    h.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(id); });
    h.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
    h.addEventListener('focus', () => show(id));
    h.addEventListener('blur', () => hide(0));
    h.addEventListener('click', e => { if (e.pointerType && e.pointerType !== 'mouse') { e.stopPropagation(); active === id ? show(null) : show(id); } });
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(id); } if (e.key === 'Escape') h.blur(); });
  });
  slide.addEventListener('click', e => { if (!e.target.closest('.hit')) show(null); });   // tap elsewhere clears
  if (o.hook) Deck.hook(o.hook, { reset() { clearTimeout(leaveT); show(null); } });
};
PEB(document.getElementById('cover-g'), { interactive: true, hook: 1 });
