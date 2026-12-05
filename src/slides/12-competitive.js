/* 12 · evidence matrix rendered from DECK.competitors; click a cell for the statement and its source */
(() => {
  const C = DECK.competitors, $ = id => document.getElementById(id);
  const ST = { s: 'Publicly stated', p: 'Partly stated', n: 'Not verified', x: 'Outside initial scope', h: 'Proposed' };
  const slide = document.querySelector('.s12');
  let html = '<div class="hdr" data-s="0" data-fx="fade" style="--d:200"><span></span>' + C.cols.map(c => `<span class="${c.id === 'us' ? 'us' : ''}"><b>${c.name}</b>${c.sub ? `<i>${c.sub}</i>` : ''}</span>`).join('') + '</div>';
  let n = 0;
  C.groups.forEach((g, gi) => {
    html += `<div class="grp g${gi}"><h3 data-s="0" data-fx="fade" style="--d:${300 + n * 60}">${g.title}</h3>`;
    g.rows.forEach((r, ri) => {
      html += `<div class="row" data-s="0" data-fx="fade" style="--d:${350 + (n++) * 80}"><span class="lab">${r.label}</span>` +
        C.cols.map(c => { const st = r.cells[c.id][0]; return `<button class="cell ${c.id === 'us' ? 'us' : ''}" data-g="${gi}" data-r="${ri}" data-c="${c.id}" aria-label="${c.name}, ${r.label}: ${ST[st]}"><i class="g g-${st}"></i></button>`; }).join('') + '</div>';
    });
    html += '</div>';
  });
  $('cm-table').innerHTML = html;
  const out = $('cm-out');
  function show(gi, ri, cid) {
    const r = C.groups[gi].rows[ri], c = C.cols.find(x => x.id === cid), [st, tx] = r.cells[cid];
    Deck.$$('.s12 .cell').forEach(b => b.classList.toggle('sel', +b.dataset.g === gi && +b.dataset.r === ri && b.dataset.c === cid));
    out.innerHTML = `<div class="rk">${c.name}<span>${r.label}</span></div><div class="st"><i class="g g-${st}"></i>${ST[st]}</div><p>${tx}</p>` +
      (C.sources[cid] ? `<p class="src">Source: ${C.sources[cid]}</p>` : '<p class="src">A proposal to test with buyers and sellers. Not a verified capability.</p>');
  }
  Deck.$$('.s12 .cell').forEach(b => b.addEventListener('click', () => show(+b.dataset.g, +b.dataset.r, b.dataset.c)));
  const sync = () => Deck.state.step >= 1 ? show(1, 1, 'us') : show(0, 2, 'sb');
  show(0, 2, 'sb');
  Deck.hook(12, { enter: sync, step: sync, final() { show(1, 1, 'us'); } });
})();
