/* 06 · stakeholder bays rendered from DECK.stakeholders; the initial-focus bay is tagged, the rest are later expansion */
(() => {
  const el = document.getElementById('st-bays');
  el.innerHTML = DECK.stakeholders.map((g, i) => `
    <section class="bay${g.initial ? ' now' : ''}" tabindex="0" data-s="0" style="--d:${350 + i * 110}" aria-label="${g.title}${g.initial ? ', initial focus' : ', later expansion'}">
      <div class="bub"><svg class="ic"><use href="#i-${g.icon}"/></svg></div>
      <h3>${g.title}</h3>
      <span class="ftag ${g.initial ? 'ftag--now">Initial focus' : 'ftag--later">Later expansion'}</span>
      <ul>${g.roles.map(r => `<li>${r}</li>`).join('')}</ul>
    </section>`).join('');
})();
