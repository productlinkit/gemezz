/* =========================================================
   GAME RANDOMIZER: one tap shuffles and lands on a game with Play / Shuffle again
   ========================================================= */
const Randomizer = (() => {
  const cfg = RANDOMIZER_CONFIG;
  let last = null, running = false;

  const weightOf = g => cfg.weights.base * (g.isNew ? cfg.weights.new : 1) * (g.isHot ? cfg.weights.hot : 1) *
    (inActiveCompetition(g) ? cfg.weights.event : 1);

  function pool() {
    const recent = recentGames().slice(0, cfg.excludeRecent);
    let list = GAMES.filter(g => !recent.includes(g.id));
    if (!list.length) list = GAMES.filter(g => g.id !== recent[0]);   // tiny catalogue: allow older recents back in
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
    document.body.insertAdjacentHTML('beforeend', `
    <div class="modal sheet" id="rndSheet" role="dialog" aria-modal="true" aria-label="${t('rnd.title')}"><div class="modal-box">
      <div class="sheet-head"><h2>${ICON('dice')}${t('rnd.title')}</h2>
        <button class="icon-btn" aria-label="${t('common.close')}" onclick="closeModal('rndSheet')">${ICON('close')}</button></div>
      <div class="rnd-stage" id="rndStage" aria-live="polite"></div>
      <div class="rnd-actions">
        <button class="btn-outline lg" id="rndAgain">${ICON('refresh')}${t('rnd.again')}</button>
        <button class="btn-gold lg" id="rndPlay">${ICON('play')}${t('common.play')}</button>
      </div>
    </div></div>`);
    $('#rndSheet').onclick = e => { if (e.target.id === 'rndSheet') closeModal('rndSheet'); };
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
    $('#rndAgain').disabled = b; $('#rndPlay').disabled = b || !last;
  }

  function open() { ensureSheet(); openModal('rndSheet'); shuffle(); }
  return { open };
})();
