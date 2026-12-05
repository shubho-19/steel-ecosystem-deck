/* 06 · stakeholder bays rendered from DECK.stakeholders */
(() => {
  const el = document.getElementById('st-bays');
  el.innerHTML = DECK.stakeholders.map((g, i) => `
    <section class="bay" tabindex="0" data-s="0" style="--d:${350 + i * 110}" aria-label="${g.title}">
      <div class="bub"><svg class="ic"><use href="#i-${g.icon}"/></svg></div>
      <h3>${g.title}</h3>
      <ul>${g.roles.map(r => `<li>${r}</li>`).join('')}${g.explore ? `<li class="explore">${g.explore}<br><i>to be explored</i></li>` : ''}</ul>
    </section>`).join('');
})();
