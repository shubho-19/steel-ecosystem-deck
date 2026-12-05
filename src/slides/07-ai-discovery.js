/* 07 · AI discovery: typed requirement -> structured fields -> explained, ranked matches */
(() => {
  const TEXT = 'Need 120 MT of ISMC 200 for a warehouse project near Manesar, delivery within 3 weeks.';
  const HTML = 'Need <mark>120 MT</mark> of <mark>ISMC 200</mark> for a <mark>warehouse</mark> project <mark>near Manesar</mark>, delivery <mark>within 3 weeks</mark>.';
  const FIELDS = [['Product', 'ISMC 200'], ['Quantity', '120 MT'], ['Location', 'Near Manesar'], ['Delivery timeline', 'Within 3 weeks'], ['Project type', 'Warehouse'], ['Grade or standard', 'Not specified. Add it to sharpen the match.', true]];
  const SUPP = [
    { n: 'Supplier A', loc: 'Gurugram', fit: 'Strong fit', score: 92, ev: [['ok', 'Lists ISMC 200 in its catalogue'], ['ok', 'Service area includes Manesar'], ['ok', 'States lead time within 3 weeks'], ['ok', 'GST registration checked']] },
    { n: 'Supplier B', loc: 'Faridabad', fit: 'Good fit', score: 84, ev: [['ok', 'Lists ISMC 200 in its catalogue'], ['ok', 'Service area includes Manesar'], ['flag', 'Capacity not yet confirmed'], ['ok', 'GST registration checked']] },
    { n: 'Supplier C', loc: 'Bawal', fit: 'Partial fit', score: 71, ev: [['flag', 'Lists ISMC sections, grade not specified'], ['ok', 'Service area includes Manesar'], ['flag', 'Lead time not stated'], ['ok', 'GST registration checked']] },
  ];
  const icon = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  document.getElementById('ai-fields').innerHTML = FIELDS.map((f, i) =>
    `<li class="${f[2] ? 'miss' : ''}" data-s="1" style="--d:${i * 170}"><div class="l">${f[0]}${f[2] ? ', missing' : ''}</div><div class="v"><span contenteditable="true" spellcheck="false" role="textbox" aria-label="${f[0]}">${f[1]}</span>${icon('pencil')}</div></li>`).join('');
  const ml = document.getElementById('ai-matches');
  ml.innerHTML = SUPP.map((s, i) => `
    <li data-s="2" style="--d:${i * 200}" class="${i === 0 ? 'open' : ''}">
      <button class="m" aria-expanded="${i === 0}">
        <span class="rk">${i + 1}</span>
        <span><span class="nm">${s.n}<small>${s.loc}</small></span><div class="fit">${s.fit}. ${s.ev.filter(e => e[0] === 'ok').length} of ${s.ev.length} signals confirmed</div></span>
        <span class="sc"><b>${s.score}</b><i style="--w:${s.score}%"></i></span>
      </button>
      <div class="ev">${s.ev.map(e => `<span class="${e[0]}">${icon(e[0] === 'ok' ? 'circle-check' : 'triangle-alert')}${e[1]}</span>`).join('')}</div>
    </li>`).join('');
  Deck.$$('.s07 .matches li').forEach(li => li.querySelector('.m').addEventListener('click', () => {
    const open = !li.classList.contains('open');
    Deck.$$('.s07 .matches li').forEach(o => { o.classList.remove('open'); o.querySelector('.m').setAttribute('aria-expanded', 'false'); });
    if (open) { li.classList.add('open'); li.querySelector('.m').setAttribute('aria-expanded', 'true'); }
  }));

  const typed = document.querySelector('#ai-q .typed');
  const full = () => { typed.innerHTML = HTML; };
  let typing = false;
  function type() {
    typed.textContent = ''; typing = true; let i = 0;
    const tick = () => {
      if (!typing) return;
      i += 2; typed.textContent = TEXT.slice(0, i);
      if (i < TEXT.length) Deck.later(tick, 34); else { typing = false; full(); }
    };
    Deck.later(tick, 700);
  }
  Deck.hook(7, {
    reset() { typing = false; typed.textContent = ''; },
    enter(e) { if (e.instant || Deck.state.step > 0) { typing = false; full(); } else type(); },
    step() { if (typing) { typing = false; } full(); },
    final() { full(); },
  });
})();
