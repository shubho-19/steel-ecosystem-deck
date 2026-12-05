/* 14 · workstream table; step 2 shows the roadmap gates the evidence decides (same data as slide 15) */
(() => {
  const R = DECK.research;
  document.getElementById('rs-table').innerHTML =
    `<div class="wr hd" data-s="0" data-fx="fade" style="--d:300"><span>Workstream</span><span>What we need to learn</span><span>How we plan to learn it</span></div>` +
    R.map((r, i) => `<div class="wr" role="row" data-s="0" data-fx="fade" style="--d:${420 + i * 90 - i * i * 4}"><h3>${r.name}</h3><div class="l">${r.learn}</div><div class="h">${r.how}</div></div>`).join('');
  document.getElementById('rs-gates').innerHTML = DECK.roadmap.map((p, i) =>
    `<li data-s="1" data-fx="fade" style="--d:${180 + i * 110}"><span class="pn">${i + 1}</span><div><b>${p.name}</b><span class="g">${p.gate}</span></div></li>`).join('');
})();
