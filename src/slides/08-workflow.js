/* 08 · stepper + stage: a requirement becomes a tender, then comparable quotations */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const STEPS = [['Buyer creates a requirement', 'Buyer'], ['AI structures the tender', 'AI'], ['Buyer validates the information', 'Buyer'], ['Relevant sellers receive the opportunity', 'Platform'], ['Sellers submit structured quotations', 'Sellers'], ['AI compares the quotations', 'AI']];
  const rail = document.getElementById('wf-rail');
  rail.innerHTML = STEPS.map((s, i) => `<li data-s="0" style="--d:${300 + i * 90}"><button class="step" data-i="${i}"><span class="dot">${i + 1}</span><span><b>${s[0]}</b><small>${s[1]}</small></span></button></li>`).join('');
  Deck.$$('.step', rail).forEach(b => b.addEventListener('click', () => Deck.setStep(+b.dataset.i)));
  const paint = () => Deck.$$('li', rail).forEach((li, i) => { li.classList.toggle('cur', i === Deck.state.step); li.classList.toggle('done', i < Deck.state.step); });
  const R = [['Item', 'ISMC 200'], ['Quantity', '120 MT'], ['Delivery location', 'Near Manesar'], ['Required by', 'Within 3 weeks'], ['Project type', 'Warehouse'], ['Grade or standard', null, 'IS 2062 E250'], ['Payment terms', null, '30% advance, balance on delivery']];   // third value: what the buyer adds at review
  const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  document.getElementById('wf-draft').innerHTML = R.map((r, i) => `<div class="frow ${r[1] ? '' : 'miss'}" data-s="1" style="--d:${i * 110}"><span class="k">${r[0]}</span><span class="val">${r[1] || 'Missing. Ask the buyer.'}</span><span class="st">${r[1] ? 'Suggested by AI' : ic('triangle-alert') + 'Needs input'}</span></div>`).join('');
  document.getElementById('wf-review').innerHTML = R.map((r, i) => `<div class="frow ${r[1] ? '' : 'filled'}" data-s="2" style="--d:${i * 90}"><span class="k">${r[0]}</span><span class="val">${r[1] || r[2]}${r[1] ? '' : '<em class="chip">Buyer input</em>'}</span><span class="st">${ic('circle-check')}Confirmed</span></div>`).join('');

  // step 4: fan from tender to sellers
  const fan = document.getElementById('wf-fan');
  const mk = (n, a, p = fan) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  mk('rect', { x: 20, y: 190, width: 220, height: 160, rx: 8, fill: '#101F32', 'data-s': 3, 'data-fx': 'fade' });
  mk('text', { x: 130, y: 258, 'text-anchor': 'middle', fill: '#fff', 'font-size': 24, 'font-weight': 620, 'data-s': 3, 'data-fx': 'fade' }).textContent = 'Tender';
  mk('text', { x: 130, y: 292, 'text-anchor': 'middle', fill: '#B6C3D1', 'font-size': 17, 'data-s': 3, 'data-fx': 'fade' }).textContent = 'Confirmed by buyer';
  const sellers = [['Supplier A', 1], ['Supplier B', 1], ['Supplier C', 1], ['Supplier D', 1], ['Supplier E', 0], ['Supplier F', 0]];
  sellers.forEach(([n, rel], i) => {
    const y = 20 + i * 88, x = 660;
    mk('path', { d: `M240 270 C 440 270, 460 ${y + 30}, ${x} ${y + 30}`, fill: 'none', stroke: rel ? '#17BEA6' : '#CBD5DD', 'stroke-width': rel ? 2.5 : 1.5, 'stroke-dasharray': rel ? null : '4 6', pathLength: rel ? 1 : null, 'data-s': 3, 'data-fx': rel ? 'draw' : 'fade', style: `--d:${300 + i * 110}` });
    mk('rect', { x, y, width: 300, height: 60, rx: 6, fill: rel ? '#D9F7EF' : '#fff', stroke: rel ? '#17BEA6' : '#CBD5DD', 'stroke-dasharray': rel ? null : '4 5', 'data-s': 3, 'data-fx': 'fade', style: `--d:${500 + i * 110}` });
    mk('text', { x: x + 22, y: y + 38, fill: rel ? '#101F32' : '#5A6B7C', 'font-size': 21, 'font-weight': 560, 'data-s': 3, 'data-fx': 'fade', style: `--d:${500 + i * 110}` }).textContent = n;
    mk('text', { x: x + 322, y: y + 38, fill: rel ? '#0B7F70' : '#5A6B7C', 'font-size': 17, 'font-weight': 600, 'data-s': 3, 'data-fx': 'fade', style: `--d:${500 + i * 110}` }).textContent = rel ? 'Relevant' : 'Not a fit';
  });

  // steps 5 and 6: structured quotes, then comparison
  const FIELDS = ['Price per tonne', 'Freight', 'Taxes', 'Lead time', 'Validity', 'Payment terms', 'Exclusions'];
  const cols = ['Supplier A', 'Supplier B', 'Supplier C'];
  const widths = [[70, 60, 50, 45, 40, 62, 55], [60, 42, 50, 66, 52, 48, 0], [75, 58, 50, 40, 60, 54, 46]];
  document.getElementById('wf-quotes').innerHTML = '<div class="h" data-s="4"></div>' + cols.map((c, j) => `<div class="h" data-s="4" style="--d:${j * 120}">${c}</div>`).join('') +
    FIELDS.map((f, i) => `<div class="k" data-s="4" style="--d:${i * 70}">${f}</div>` + cols.map((c, j) => `<div data-s="4" style="--d:${i * 70 + j * 90}"><span class="sk ${widths[j][i] ? '' : 'miss'}"><i style="--w:${widths[j][i] || 40}%"></i></span></div>`).join('')).join('');
  const Q = [['Price per tonne', ['Middle', 'Lowest', 'Highest'], 1], ['Freight', ['Included', 'Extra', 'Included'], 1], ['Taxes', ['GST extra', 'GST extra', 'GST extra'], 0], ['Lead time', ['10 days', '3 weeks', '16 days'], 1], ['Validity', ['7 days', '15 days', '7 days'], 1], ['Payment terms', ['Advance', 'Advance', 'Advance'], 0], ['Exclusions', ['Unloading', 'None stated', 'Cutting charges'], 1]];
  document.getElementById('wf-compare').innerHTML = '<div class="h"></div>' + cols.map((c, j) => `<div class="h" data-s="5" style="--d:${j * 100}">${c}</div>`).join('') +
    Q.map((r, i) => `<div class="k ${r[2] ? 'diff' : ''}" data-s="5" style="--d:${i * 70}">${r[0]}</div>` + r[1].map((v, j) => `<div class="${r[2] ? 'diff' : ''}" data-s="5" style="--d:${i * 70 + j * 60}">${v}</div>`).join('')).join('');

  Deck.hook(8, { enter: paint, step: paint, final: paint });
})();
