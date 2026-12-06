/* =========================================================
   GAME RANDOMIZER: one tap shuffles and lands on a game with Play / Shuffle again.
   Genre filter, recently played games skipped, new and trending games weighted up and labelled.
   ========================================================= */
const Randomizer = (() => {
  const cfg = RANDOMIZER_CONFIG;
  let genre = 'All', last = null, running = false;

  const weightOf = g => cfg.weights.base * (g.isNew ? cfg.weights.new : 1) * (g.isHot ? cfg.weights.hot : 1) *
    (inActiveCompetition(g) ? cfg.weights.event : 1);

  function pool() {
    const inGenre = GAMES.filter(g => genre === 'All' || g.genre === genre || g.cats.includes(genre));
    const recent = recentGames().slice(0, cfg.excludeRecent);
    let list = inGenre.filter(g => !recent.includes(g.id));
    if (!list.length) list = inGenre.filter(g => g.id !== recent[0]);   // tiny genre: allow older recents back in
    if (list.length > 1 && last) list = list.filter(g => g.id !== last.id); // "Shuffle again" always changes the game
    return list;
  }
  function pick(list) {
    const total = list.reduce((s, g) => s + weightOf(g), 0);
    let r = Math.random() * total;
    for (const g of list) { r -= weightOf(g); if (r <= 0) return g; }
    return list[list.length - 1];
  }

  function ensureSheet() {
    if ($('#rndSheet')) return;
    const genres = ['All', ...CATEGORIES.map(c => c.name).filter(c => c !== 'Top Chart')];
    document.body.insertAdjacentHTML('beforeend', `
    <div class="modal sheet" id="rndSheet" role="dialog" aria-modal="true" aria-label="${t('rnd.title')}"><div class="modal-box">
      <div class="sheet-head"><h2>${ICON('dice')}${t('rnd.title')}</h2>
        <button class="icon-btn" aria-label="${t('common.close')}" onclick="closeModal('rndSheet')">${ICON('close')}</button></div>
      <div class="rnd-bar">
        <label class="rnd-genre"><span class="sr-only">${t('rnd.genre')}</span>${ICON('filter')}
          <select id="rndGenre">${genres.map(g => `<option value="${esc(g)}">${g === 'All' ? t('rnd.allGenres') : t('cat.' + g)}</option>`).join('')}</select></label>
        <small class="rnd-skip" id="rndSkip"></small>
      </div>
      <div class="rnd-stage" id="rndStage" aria-live="polite"></div>
      <div class="rnd-actions">
        <button class="btn-outline lg" id="rndAgain">${ICON('refresh')}${t('rnd.again')}</button>
        <button class="btn-gold lg" id="rndPlay">${ICON('play')}${t('common.play')}</button>
      </div>
    </div></div>`);
    $('#rndSheet').onclick = e => { if (e.target.id === 'rndSheet') closeModal('rndSheet'); };
    $('#rndGenre').onchange = e => { genre = e.target.value; last = null; shuffle(); };
    $('#rndAgain').onclick = () => shuffle();
    $('#rndPlay').onclick = e => { if (last && !running) playGame(last, e); };
  }

  const Result = g => {
    const why = [inActiveCompetition(g) && ['event', t('rnd.why.event')], g.isNew && ['new', t('rnd.why.new')], g.isHot && ['hot', t('rnd.why.hot')]].filter(Boolean);
    return `<div class="rnd-card landed">
      <div class="art"><img src="${g.art}" alt="">${Ribbons(g)}</div>
      <div class="rnd-info"><h3>${esc(g.name)}</h3><small>${t('cat.' + g.genre)}</small>
        ${why.length ? `<div class="why">${why.map(([k, l]) => `<span class="why-${k}">${l}</span>`).join('')}</div>` : ''}</div></div>`;
  };

  function shuffle() {
    if (running) return;
    const list = pool(), stage = $('#rndStage');
    if (!list.length) { last = null; stage.innerHTML = `<p class="empty-sm">${t('rnd.empty')}</p>`; setBusy(false); return; }
    const final = pick(list);
    if (reducedMotion()) { last = final; stage.innerHTML = Result(final); setBusy(false); return; }

    running = true; setBusy(true);
    stage.innerHTML = `<div class="rnd-reel"><img id="rndFrame" alt=""><span class="rnd-label">${t('rnd.shuffling')}</span></div>`;
    const frame = $('#rndFrame'), deck = list.length > 1 ? list : GAMES, t0 = performance.now();
    // preload the winner so the landing frame is instant
    new Image().src = final.art;
    let delay = 55;
    const step = () => {
      if (performance.now() - t0 >= cfg.shuffleMs) {
        last = final; running = false; stage.innerHTML = Result(final); setBusy(false); return;
      }
      frame.src = deck[Math.floor(Math.random() * deck.length)].icon;
      frame.parentNode.classList.toggle('flip');
      delay *= 1.18;                 // ease out: frames slow down before landing
      setTimeout(step, delay);
    };
    step();
  }
  function setBusy(b) {
    $('#rndAgain').disabled = b; $('#rndPlay').disabled = b || !last; $('#rndGenre').disabled = b;
  }

  function open() {
    ensureSheet();
    const n = Math.min(recentGames().length, cfg.excludeRecent);
    $('#rndSkip').textContent = n ? t('rnd.skipping', { n }) : '';
    openModal('rndSheet'); shuffle();
  }
  // The blue Random Game button (Home and Games): a slot-machine window with two real game icons around a dice.
  // The side icons roll twice, then rest (WCAG 2.2.2: stops within 5 s).
  function button(btn) {
    const reel = btn.querySelector('.reel'), pool = GAMES.slice().sort(() => Math.random() - .5);
    let n = 2, rolls = 0;
    reel.innerHTML = `<img src="${pool[0].icon}" alt=""><span class="q">${ICON('dice')}</span><img src="${pool[1].icon}" alt="">`;
    const roll = () => {
      reel.querySelectorAll('img').forEach((img, k) => setTimeout(() => {
        img.src = pool[n++ % pool.length].icon; img.classList.remove('roll'); void img.offsetWidth; img.classList.add('roll');
      }, k * 180));
      if (++rolls < 2) setTimeout(roll, 2000);
    };
    if (!reducedMotion()) setTimeout(roll, 1200);
    btn.onclick = () => open();
  }
  return { open, button };
})();
