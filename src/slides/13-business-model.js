/* 13 · six proposed levers rise like a staircase; one stepped line traces the tops as they arrive.
   Only the first lever is established as free. */
(() => {
  const L = [
    ['Free basic business presence', 'Profile, catalogue and basic verification.', 'badge-check'],
    ['Premium seller subscriptions', 'Extra tools and reach for active sellers.', 'layers'],
    ['Qualified lead access', 'Buyer requirements that match a seller’s categories.', 'file-search'],
    ['Premium portfolio and analytics', 'Richer profiles and performance insight.', 'layout-list'],
    ['Sponsored visibility', 'Paid placement, clearly labelled.', 'eye'],
    ['Value-added partner services', 'Services from partners around a project.', 'handshake'],
  ];
  const X0 = 96, STEP = 288, W = 268, BASE = 880, h = i => 236 + i * 48;
  document.getElementById('bm-stairs').innerHTML = L.map((l, i) =>
    `<article class="blk ${i === 0 ? 'free' : ''}" data-s="${i === 0 ? 0 : 1}" style="left:${i * STEP}px;height:${h(i)}px;--d:${i === 0 ? 500 : 250 + i * 170}"><svg class="ic"><use href="#i-${l[2]}"/></svg><h3>${l[0]}</h3><p>${l[1]}</p><span class="tag">${i === 0 ? 'Free to start' : 'Pricing under research'}</span></article>`).join('');
  // the stair profile: up each riser, across each tread (the 20px gaps are bridged)
  let d = `M${X0} ${BASE - h(0)}H${X0 + W}`;
  for (let i = 1; i < L.length; i++) { const x = X0 + i * STEP, y = BASE - h(i); d += `H${x}V${y}H${x + W}`; }
  document.getElementById('bm-line').setAttribute('d', d);
})();
