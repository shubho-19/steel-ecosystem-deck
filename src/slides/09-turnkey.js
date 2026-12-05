/* 09 · blueprint plan of a 50,000 sq. ft. warehouse; seven roles attach to it; click a role for its shortlist */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('tk-svg');
  const mk = (n, a, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const X0 = 900, X1 = 1520, Y0 = 470, Y1 = 750, NC = 8, NR = 4;
  const gx = i => X0 + (X1 - X0) * i / NC, gy = j => Y0 + (Y1 - Y0) * j / NR;
  // footprint + interior
  mk('rect', { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, class: 'wall', pathLength: 1, 'data-s': 0, 'data-fx': 'fade', style: '--d:300' });
  for (let i = 1; i < NC; i++) mk('line', { x1: gx(i), y1: Y0, x2: gx(i), y2: Y1, class: 'grid', 'data-s': 0, 'data-fx': 'fade', style: `--d:${500 + i * 60}` });
  for (let j = 1; j < NR; j++) mk('line', { x1: X0, y1: gy(j), x2: X1, y2: gy(j), class: 'grid', 'data-s': 0, 'data-fx': 'fade', style: `--d:${700 + j * 60}` });
  mk('line', { x1: X0, y1: (Y0 + Y1) / 2, x2: X1, y2: (Y0 + Y1) / 2, class: 'roof', 'data-s': 0, 'data-fx': 'fade', style: '--d:1000' });
  // grid bubbles: columns 1..9 on top, rows A..E on the left
  for (let i = 0; i <= NC; i++) { mk('circle', { cx: gx(i), cy: Y0 - 28, r: 14, class: 'bub', 'data-s': 0, 'data-fx': 'scale', style: `--d:${800 + i * 50}` }); mk('text', { x: gx(i), y: Y0 - 27, class: 'bt', 'data-s': 0, 'data-fx': 'fade', style: `--d:${800 + i * 50}` }).textContent = i + 1; }
  for (let j = 0; j <= NR; j++) { mk('circle', { cx: X0 - 30, cy: gy(j), r: 14, class: 'bub', 'data-s': 0, 'data-fx': 'scale', style: `--d:${1000 + j * 50}` }); mk('text', { x: X0 - 30, y: gy(j) + 1, class: 'bt', 'data-s': 0, 'data-fx': 'fade', style: `--d:${1000 + j * 50}` }).textContent = 'ABCDE'[j]; }
  const cx = (X0 + X1) / 2, cy = (Y0 + Y1) / 2;
  mk('rect', { x: cx - 190, y: cy - 62, width: 380, height: 124, fill: '#101F32', 'data-s': 0, 'data-fx': 'fade', style: '--d:1100' });
  mk('text', { x: cx, y: cy + 8, class: 'area', 'data-s': 0, 'data-fx': 'fade', style: '--d:1150' }).textContent = '50,000 sq. ft.';
  mk('text', { x: cx, y: cy + 42, class: 'area2', 'data-s': 0, 'data-fx': 'fade', style: '--d:1250' }).textContent = 'Industrial warehouse';

  const ROLES = [
    { id: 'peb', name: 'PEB manufacturers', icon: 'warehouse', at: [1000, 330], to: [1000, Y0], need: 'Design, fabrication and erection capacity for a building of this size.', fits: [['Category match', 1], ['Similar building size', 1], ['Capacity to confirm', 0]] },
    { id: 'steel', name: 'Steel suppliers', icon: 'package', at: [1245, 330], to: [1245, Y0], need: 'Sections, plates and sheets in the quantity and delivery window the project needs.', fits: [['Category match', 1], ['Service area', 1], ['Stock to confirm', 0]] },
    { id: 'design', name: 'Structural designers', icon: 'pencil-ruler', at: [1490, 330], to: [1490, Y0], need: 'Structural design and detailing experience on industrial buildings.', fits: [['Category match', 1], ['Industrial experience', 1], ['Availability to confirm', 0]] },
    { id: 'civil', name: 'Civil contractors', icon: 'hard-hat', at: [1695, 540], to: [X1, 540], need: 'Foundations, flooring and site works near the project location.', fits: [['Category match', 1], ['Near the site', 1], ['Team size to confirm', 0]] },
    { id: 'mep', name: 'MEP contractors', icon: 'wrench', at: [1695, 650], to: [X1, 650], need: 'Electrical, plumbing and fire-line installation for industrial sites.', fits: [['Category match', 1], ['Industrial experience', 0], ['Availability to confirm', 0]] },
    { id: 'transport', name: 'Transporters', icon: 'truck', at: [1100, 860], to: [1100, Y1], need: 'Handling of long and heavy loads on the route to the site.', fits: [['Category match', 1], ['Route coverage', 1], ['Fleet to confirm', 0]] },
    { id: 'equip', name: 'Equipment providers', icon: 'forklift', at: [1350, 860], to: [1350, Y1], need: 'Cranes, hydras and scaffolding for the erection window.', fits: [['Category match', 1], ['Service area', 0], ['Availability to confirm', 0]] },
  ];
  const chips = document.getElementById('tk-chips');
  const icon = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  ROLES.forEach((r, i) => {
    const horiz = r.to[1] === r.at[1];
    const d = horiz ? `M${r.at[0] - 116} ${r.at[1]}L${r.to[0]} ${r.to[1]}` : `M${r.at[0]} ${r.at[1] + (r.to[1] < r.at[1] ? -29 : 29)}L${r.to[0]} ${r.to[1]}`;
    r.lead = mk('path', { d, class: 'lead', pathLength: 1, 'data-s': 1, 'data-fx': 'draw', style: `--d:${i * 110}` });
    r.dot = mk('circle', { cx: r.to[0], cy: r.to[1], r: 6, class: 'dot', 'data-s': 1, 'data-fx': 'scale', style: `--d:${500 + i * 110}` });
    const b = document.createElement('button');
    b.className = 'chip'; b.setAttribute('data-s', 1); b.setAttribute('data-fx', 'scale'); b.style.cssText = `left:${r.at[0] - 116}px;top:${r.at[1] - 29}px;--d:${300 + i * 110}`;
    b.innerHTML = icon(r.icon) + `<span>${r.name}</span>`; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => select(r.id));
    chips.appendChild(b); r.btn = b;
  });
  const out = document.getElementById('tk-short');
  function select(id) {
    const r = ROLES.find(x => x.id === id);
    if (!r) { ROLES.forEach(o => { o.btn.classList.remove('sel'); o.btn.setAttribute('aria-pressed', 'false'); o.lead.classList.remove('sel'); o.dot.classList.remove('sel'); }); return; }
    ROLES.forEach(o => { const on = o === r; o.btn.classList.toggle('sel', on); o.btn.setAttribute('aria-pressed', on); o.lead.classList.toggle('sel', on); o.dot.classList.toggle('sel', on); });
    const P = [['Provider A', 'Strong fit', r.fits], ['Provider B', 'Good fit', r.fits.map((f, i) => i === 1 ? [f[0], 0] : f)], ['Provider C', 'Partial fit', r.fits.map((f, i) => i === 0 ? f : [f[0], 0])]];
    out.innerHTML = `<div class="sh">${icon(r.icon)}<h2>${r.name}</h2><span class="pill pill--dash">Illustrative</span></div>
      <p class="need"><b>Matching on:</b> ${r.need}</p>` +
      P.map(p => `<div class="prov"><div class="pn">${p[0]}<small>${p[1]}</small></div><div class="fits">${p[2].map(f => `<span class="fit ${f[1] ? '' : 'w'}">${icon(f[1] ? 'circle-check' : 'triangle-alert')}${f[0]}</span>`).join('')}</div></div>`).join('') +
      `<p class="confirm">Availability and budget are confirmed by the provider.</p>`;
  }
  const cur = () => ROLES.find(r => r.btn.classList.contains('sel'))?.id;
  const sync = () => { if (Deck.state.step >= 2) select(cur() || 'peb'); else select(null); };
  select('peb'); select(null);
  Deck.hook(9, { reset() { select(null); }, enter: sync, step: sync, final() { select(cur() || 'peb'); } });
})();
