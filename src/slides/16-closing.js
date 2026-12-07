/* 16 · closing: the same warehouse as the cover (shared PEB builder), five bays clad: the
   structure the deck opened with now stands closed in. Next steps are shown at once (no step). */
(() => {
  PEB(document.getElementById('cl-g'), { box: [980, 250, 1932, 948], clad: 5 });
  const N = [['Map structural steel traders and stockists in Delhi NCR', 'network'], ['Interview warehouse and industrial-shed buyers', 'users'], ['Test pricing concepts', 'scale'], ['Run a controlled pilot', 'flag']];
  document.getElementById('cl-next').innerHTML = N.map((n, i) => `<li data-s="0" data-fx="fade" style="--d:${1000 + i * 120 - i * i * 10}"><svg class="ic"><use href="#i-${n[1]}"/></svg>${n[0]}</li>`).join('');
})();
