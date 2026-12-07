/* 12 · gaps first: four steel and PEB sourcing gaps (restated from slide 4), our proposed response to each,
   and competitor evidence as small, sourced context. A compact strip shows the baseline features
   competitors already state. Select any competitor mark for its statement and source link. */
(() => {
  const C = DECK.competitors, $ = id => document.getElementById(id);
  const ST = { s: 'Publicly stated', p: 'Partly stated', n: 'Not confirmed in reviewed sources', x: 'Outside initial scope', h: 'Proposed' };
  const host = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const comps = C.cols.filter(c => c.id !== 'us');
  const [base, diff] = C.groups;
  const mark = (gi, ri, c, st, label) =>
    `<button class="cm" data-g="${gi}" data-r="${ri}" data-c="${c.id}" aria-label="${c.name}, ${label}: ${ST[st]}"><i class="g g-${st}"></i>${c.name}</button>`;

  // ---- the story: gap -> proposed response -> what reviewed competitors state ----
  $('cm-gaps').innerHTML =
    `<div class="gh" data-s="0" data-fx="fade" style="--d:350"><span>The gap</span><span>Our proposed response</span><span>In reviewed competitor sources</span></div>` +
    diff.rows.map((r, ri) => `
    <div class="gr" data-s="0" style="--d:${450 + ri * 120 - ri * ri * 8}">
      <p class="gap"><b>${String(ri + 1).padStart(2, '0')}</b>${r.gap}</p>
      <div class="resp"><h3>${r.label} <span class="ftag ftag--now">Proposed</span></h3><p>${r.cells.us[1]}</p></div>
      <div class="ctx">${comps.map(c => mark(1, ri, c, r.cells[c.id][0], r.label)).join('')}</div>
    </div>`).join('');

  // ---- secondary: baseline features others already state ----
  $('cm-base').innerHTML = `<h2 data-s="0" data-fx="fade" style="--d:1000">Baseline features competitors already state</h2><div class="bl" data-s="0" data-fx="fade" style="--d:1050">` +
    base.rows.map((r, ri) => `<div class="bf"><span class="bfl">${r.label}</span><span class="bfm">${comps.map(c => {
      const st = r.cells[c.id][0];
      return `<button class="dot" data-g="0" data-r="${ri}" data-c="${c.id}" aria-label="${c.name}, ${r.label}: ${ST[st]}" title="${c.name}"><i class="g g-${st}"></i></button>`;
    }).join('')}</span></div>`).join('') + `</div><p class="bk">Marks in order: ${comps.map(c => c.name).join(', ')}. Our platform plans the same baseline, except delivery tracking, which is outside the initial scope.</p>`;

  // ---- readout ----
  const out = $('cm-out');
  const key = () => {
    Deck.$$('.s12 .cm, .s12 .dot').forEach(b => b.classList.remove('sel'));
    out.innerHTML = `<h2>How to read competitor marks</h2><ul class="key">${['s', 'p', 'n'].map(k => `<li><i class="g g-${k}"></i>${ST[k]}</li>`).join('')}</ul><p class="src">Not confirmed in reviewed sources is not the same as not offered. Select any mark for the statement and its source.</p>`;
  };
  function show(gi, ri, cid) {
    const r = C.groups[gi].rows[ri], c = C.cols.find(x => x.id === cid), [st, tx, url] = r.cells[cid];
    Deck.$$('.s12 .cm, .s12 .dot').forEach(b => b.classList.toggle('sel', +b.dataset.g === gi && +b.dataset.r === ri && b.dataset.c === cid));
    out.innerHTML = `<div class="rk">${c.name}<span>${r.label}</span></div><div class="st"><i class="g g-${st}"></i>${ST[st]}</div><p>${tx}</p>` +
      (url ? `<p class="src">Source: <a href="${url}" target="_blank" rel="noopener">${host(url)}</a>, reviewed ${C.reviewed}</p>` : `<p class="src">Public sources reviewed ${C.reviewed}.</p>`);
  }
  Deck.$$('.s12 .cm, .s12 .dot').forEach(b => b.addEventListener('click', () => b.classList.contains('sel') ? key() : show(+b.dataset.g, +b.dataset.r, b.dataset.c)));
  key();
  Deck.hook(12, { reset: key, final: key });
})();
