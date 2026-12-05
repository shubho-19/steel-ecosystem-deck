/* ==========================================================================
   DECK ENGINE — navigation, steps, HUD, contents drawer, fullscreen
   Slide behaviours live in slides.js and register through Deck.hook().
   ========================================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const stage = $('#stage');
  const slides = $$('.slide');
  const N = slides.length;
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const state = { cur: -1, step: 0 };
  const timers = new Set();
  const hooks = {};

  const Deck = (window.Deck = {
    slides, N, state, $, $$,
    reduced: () => mqReduce.matches,
    hook(n, h) { hooks[n - 1] = h; },
    later(fn, ms) {
      if (mqReduce.matches) { fn(); return 0; }
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id); return id;
    },
    clearTimers() { timers.forEach(clearTimeout); timers.clear(); },
    goto, next, prev, setStep,
    countUp(el, to, o = {}) {
      const dec = o.decimals ?? 0, dur = o.dur ?? 1400, from = o.from ?? 0;
      const fmt = v => v.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (mqReduce.matches || o.instant) { el.textContent = fmt(to); return; }
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(from + (to - from) * e);
        if (p < 1 && el.isConnected) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
  });

  /* ---------- fit the 1920x1080 stage into the window ---------- */
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.setProperty('--scale', s.toFixed(4));
  }
  addEventListener('resize', fit); fit();

  /* ---------- steps ---------- */
  const maxStep = i => +(slides[i].dataset.steps || 0);

  function applySteps(slide, step) {
    $$('[data-s]', slide).forEach(el => {
      const s = +el.dataset.s;
      const h = el.dataset.h !== undefined ? +el.dataset.h : Infinity;
      const on = s <= step && step < h;
      el.classList.toggle('on', on);
      el.classList.toggle('off', !on && s <= step && step >= h);
    });
    slide.dataset.step = step;
    for (let k = 1; k <= 9; k++) slide.classList.toggle('st' + k, k <= step);
  }
  function resetSlide(slide) {
    $$('[data-s]', slide).forEach(el => el.classList.remove('on', 'off'));
    slide.dataset.step = 0;
    for (let k = 1; k <= 9; k++) slide.classList.remove('st' + k);
    const i = slides.indexOf(slide);
    hooks[i]?.reset?.(slide);
  }
  function emit(type, extra = {}) {
    const i = state.cur, slide = slides[i];
    const detail = { index: i, slide, step: state.step, ...extra };
    hooks[i]?.[type]?.(detail);
    document.dispatchEvent(new CustomEvent('deck:' + type, { detail }));
  }

  function setStep(st, o = {}) {
    const max = maxStep(state.cur);
    st = Math.max(0, Math.min(max, st));
    const prevStep = state.step;
    if (st === prevStep) return;
    state.step = st;
    Deck.clearTimers();
    applySteps(slides[state.cur], st);
    emit('step', { prev: prevStep, back: st < prevStep, instant: !!o.instant });
    updateHud(); writeHash();
  }

  function goto(i, st = 0, o = {}) {
    i = Math.max(0, Math.min(N - 1, i));
    if (i === state.cur) { setStep(st, o); return; }
    const slide = slides[i];
    st = Math.max(0, Math.min(maxStep(i), st));
    const old = slides[state.cur];
    const back = i < state.cur;
    Deck.clearTimers();
    if (old) {
      old.classList.remove('is-active'); old.classList.add('is-leaving');
      setTimeout(() => { old.classList.remove('is-leaving'); if (!old.classList.contains('is-active')) resetSlide(old); }, 460);
    }
    state.cur = i; state.step = st;
    const instant = !!o.instant || back;
    slide.classList.remove('is-leaving');
    if (instant) slide.classList.add('instant');
    stage.dataset.theme = slide.dataset.theme;
    placeDatum(slide, instant);
    resetSlide(slide);
    slide.classList.add('is-active');
    void slide.offsetWidth;
    if (!instant) {
      // paint the hidden state first so entrance transitions run
      requestAnimationFrame(() => { applySteps(slide, st); });
    } else {
      applySteps(slide, st);
      requestAnimationFrame(() => requestAnimationFrame(() => slide.classList.remove('instant')));
    }
    emit('enter', { instant, back });
    updateHud(); writeHash();
  }

  /* ---------- datum: glides between slides; drawn from its left end when it first appears ---------- */
  const datum = $('#datum'), dExt = $('#datum-ext'), dMain = $('#datum-main'), dNode = $('#datum-node');
  function placeDatum(slide, instant) {
    const y = slide.dataset.datum;
    const wasOff = datum.classList.contains('off');
    datum.classList.toggle('off', y === undefined);
    if (y === undefined) return;
    const [x0, x1] = (slide.dataset.datumSpan || '0 1920').split(' ').map(Number);
    const nx = slide.dataset.datumX;
    datum.classList.toggle('hide-node', nx === undefined);
    const set = (s = 1) => {
      dExt.style.transform = `translate(0px, ${y}px)`;
      dMain.style.transform = `translate(${x0}px, ${y}px) scaleX(${(x1 - x0) * s})`;
      if (nx !== undefined) dNode.style.transform = `translate(${nx}px, ${y}px)`;
    };
    if (wasOff || instant) {
      // no glide from a stale position: snap, then (if animating) draw the line out from x0
      [dExt, dMain, dNode].forEach(e => (e.style.transition = 'none'));
      set(instant || mqReduce.matches ? 1 : 0.0001);
      void datum.getBoundingClientRect();
      [dExt, dMain, dNode].forEach(e => (e.style.transition = ''));
      if (!instant) requestAnimationFrame(() => set(1));
    } else set(1);
  }

  function next() {
    if (state.step < maxStep(state.cur)) setStep(state.step + 1);
    else if (state.cur < N - 1) goto(state.cur + 1);
  }
  function prev() {
    if (state.step > 0) setStep(state.step - 1);
    else if (state.cur > 0) goto(state.cur - 1, maxStep(state.cur - 1), { instant: true });
  }

  function writeHash() {
    const h = '#' + (state.cur + 1) + (state.step ? '.' + state.step : '');
    try { history.replaceState(null, '', h); } catch (e) { /* file:// in some browsers */ }
  }

  /* ---------- HUD ---------- */
  const rail = $('#rail'), countEl = $('#count'), dots = $('#stepdots');
  const pad = n => String(n).padStart(2, '0');
  // chapters in slide order: { name, first, last }
  const chapters = [];
  slides.forEach((s, i) => {
    const c = chapters.at(-1);
    if (c && c.name === s.dataset.chapter) c.last = i; else chapters.push({ name: s.dataset.chapter, first: i, last: i });
  });
  const chapterOf = i => chapters.findIndex(c => i >= c.first && i <= c.last);
  function buildHud() {
    chapters.forEach((c, k) => {
      const n = c.last - c.first + 1;
      const b = document.createElement('button');
      b.className = 'seg';
      b.setAttribute('aria-label', `Chapter ${k + 1}: ${c.name}, slides ${c.first + 1} to ${c.last + 1}. Open navigator`);
      b.setAttribute('aria-controls', 'drawer');
      b.innerHTML = `<span class="lbl"><b>${pad(k + 1)}</b>${c.name}</span><span class="bar">` + Array.from({ length: n }, (_, j) => `<i data-i="${c.first + j}"></i>`).join('') + '</span>';
      b.addEventListener('click', () => toggleDrawer(true, k));
      rail.appendChild(b);
    });
  }
  function updateHud() {
    const ck = chapterOf(state.cur);
    $$('.seg', rail).forEach((b, k) => {
      b.classList.toggle('done', k < ck); b.classList.toggle('cur', k === ck);
      k === ck ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
      $$('i', b).forEach(p => { const i = +p.dataset.i; p.classList.toggle('past', i < state.cur); p.classList.toggle('now', i === state.cur); });
    });
    countEl.innerHTML = `<b>${pad(state.cur + 1)}</b> / ${N}`;
    const max = maxStep(state.cur);
    dots.innerHTML = '';
    dots.style.visibility = max ? 'visible' : 'hidden';
    for (let s = 0; s <= max; s++) {
      const b = document.createElement('button');
      b.className = s < state.step ? 'done' : s === state.step ? 'cur' : '';
      b.setAttribute('aria-label', `Step ${s + 1} of ${max + 1}`);
      b.addEventListener('click', () => setStep(s));
      dots.appendChild(b);
    }
    $$('.drawer .item').forEach((it, i) => it.classList.toggle('cur', i === state.cur));
    $$('.drawer .grp').forEach((g, k) => g.classList.toggle('cur', k === ck));
    $('#btn-prev').disabled = state.cur === 0 && state.step === 0;
    $('#btn-next').disabled = state.cur === N - 1 && state.step >= maxStep(N - 1);
    $('#btn-prev').style.opacity = $('#btn-prev').disabled ? .35 : 1;
    $('#btn-next').style.opacity = $('#btn-next').disabled ? .35 : 1;
  }

  /* ---------- contents drawer ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim'), btnToc = $('#btn-toc');
  function buildDrawer() {
    const list = $('#toc'); let html = '', last = null, k = 0;
    slides.forEach((s, i) => {
      if (s.dataset.chapter !== last) { html += `${last !== null ? '</div>' : ''}<div class="grp"><h3><b>${pad(++k)}</b>${s.dataset.chapter}</h3>`; last = s.dataset.chapter; }
      html += `<button class="item" data-i="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${s.dataset.title}</button>`;
    });
    list.innerHTML = html + '</div>';
    $$('.item', list).forEach(b => b.addEventListener('click', () => { goto(+b.dataset.i); toggleDrawer(false); }));
  }
  // chapter (optional): focus that chapter's first slide instead of the current one
  function toggleDrawer(force, chapter) {
    const open = force ?? !drawer.classList.contains('open');
    drawer.classList.toggle('open', open); scrim.classList.toggle('open', open);
    btnToc.setAttribute('aria-expanded', open);
    drawer.toggleAttribute('inert', !open);
    if (open) {
      const target = chapter != null && chapter !== chapterOf(state.cur) ? $$('.item', drawer)[chapters[chapter].first] : $('.item.cur', drawer);
      target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'nearest' });
    } else btnToc.focus({ preventScroll: true });
  }
  $('#btn-close').addEventListener('click', () => toggleDrawer(false));
  scrim.addEventListener('click', () => toggleDrawer(false));
  btnToc.addEventListener('click', () => toggleDrawer());
  /* ---------- fullscreen ---------- */
  const btnFs = $('#btn-fs');
  function toggleFs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.();
  }
  btnFs.addEventListener('click', toggleFs);
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    btnFs.setAttribute('aria-label', on ? 'Exit full screen (F)' : 'Full screen (F)');
    $('.i-enter', btnFs).style.display = on ? 'none' : '';
    $('.i-exit', btnFs).style.display = on ? '' : 'none';
    fit();
  });

  $('#btn-prev').addEventListener('click', prev);
  $('#btn-next').addEventListener('click', next);

  /* ---------- keyboard ---------- */
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t.matches?.('input, textarea, select, [contenteditable="true"]')) return;
    const onControl = t.closest?.('button, a, [role="button"]');
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case 'ArrowDown': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': case 'ArrowUp': e.preventDefault(); prev(); break;
      case ' ': if (onControl) return; e.preventDefault(); e.shiftKey ? prev() : next(); break;
      case 'Home': e.preventDefault(); goto(0); break;
      case 'End': e.preventDefault(); goto(N - 1, maxStep(N - 1)); break;
      case 'f': case 'F': toggleFs(); break;
      case 'g': case 'G': case 'c': case 'C': toggleDrawer(); break;
      case 'Escape': if (drawer.classList.contains('open')) toggleDrawer(false); break;
      default: return;
    }
  });

  /* ---------- wheel + swipe (optional scroll-based navigation) ---------- */
  let lastWheel = 0, lastTrigger = 0;
  addEventListener('wheel', e => {
    if (drawer.classList.contains('open')) return;
    const now = performance.now(), gap = now - lastWheel; lastWheel = now;
    if (gap < 160 || now - lastTrigger < 520) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 18) return;
    lastTrigger = now; d > 0 ? next() : prev();
  }, { passive: true });
  let tx = 0, ty = 0;
  addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) dx < 0 ? next() : prev();
  }, { passive: true });

  /* ---------- print: render final states of every slide ---------- */
  addEventListener('beforeprint', () => {
    slides.forEach((s, i) => { applySteps(s, 99); hooks[i]?.final?.(s); });
  });

  /* ---------- boot (called by the bundle after slide scripts have registered) ---------- */
  buildHud(); buildDrawer();
  Deck.start = () => {
    const m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
    const startI = m ? +m[1] - 1 : 0, startS = m && m[2] ? +m[2] : 0;
    const boot = () => goto(startI, startS, { instant: !!m && (startI > 0 || startS > 0) });
    if (document.fonts?.ready) document.fonts.ready.then(boot); else boot();
    addEventListener('hashchange', () => {
      const mm = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
      if (mm && (+mm[1] - 1 !== state.cur || +(mm[2] || 0) !== state.step)) goto(+mm[1] - 1, +(mm[2] || 0), { instant: true });
    });
  };
})();
