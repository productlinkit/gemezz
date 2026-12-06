/* =========================================================
   DAILY LOGIN REWARD: UI (home card, first-visit pop-up, rules)
   States: guest, loading, load error, not claimed, claimed today, streak broken, claim error
   All decisions come from DailyRewardAPI (server); this file only renders.
   ========================================================= */
const DailyReward = (() => {
  const POPUP_KEY = 'gz_dr_popup_seen';
  let st = null;            // last status from the server
  let phase = 'loading';    // loading | ready | loadError
  let claiming = false, claimError = false, lastClaim = null;
  let cardEl = null, tick = null;

  const milestoneDays = () => st.schedule.filter(d => d.milestone).map(d => d.day);
  const rewardFor = day => st.schedule[day - 1];

  /* ---------- pieces ---------- */
  function Strip() {
    const n = st.cycleLength, today = st.todayDay;
    const start = Math.min(Math.max(1, today - 3), Math.max(1, n - 6));
    const days = st.schedule.slice(start - 1, start + 6);
    return `<ol class="dr-strip">${days.map(d => {
      const isToday = d.day === today;
      const state = d.day < today || (isToday && st.claimedToday) ? 'claimed' : isToday ? 'today' : 'upcoming';
      return `<li class="dr-day ${state}${d.milestone ? ' milestone' : ''}" aria-label="${t('dr.day', { n: d.day })}, ${t('common.pts', { n: d.points })}${state === 'claimed' ? ', ' + t('dr.claimed') : ''}">
        <span class="d">${isToday ? t('dr.today') : t('dr.day', { n: d.day })}</span>
        <span class="tok">${state === 'claimed' ? ICON('check') : d.badge ? ICON('medal') : d.frame ? ICON('frame') : PT()}</span>
        <span class="p">+${d.points}</span></li>`;
    }).join('')}</ol>`;
  }

  function Track() {
    const n = st.cycleLength, streak = st.currentStreak;
    const next = milestoneDays().find(d => d > streak);
    // Before today's claim the caption says so; the countdown to the next milestone only shows after it
    const caption = !st.claimedToday && st.canClaim ? t('dr.claimToday')
      : next ? (next - streak === 1 ? t('dr.toMilestone1', { day: next }) : t('dr.toMilestone', { n: next - streak, day: next })) : '';
    return `<div class="dr-track" aria-hidden="true"><div class="bar"><i style="width:${(streak / n) * 100}%"></i></div>
      ${milestoneDays().map(d => `<span class="mk${d <= streak ? ' on' : ''}" style="left:${(d / n) * 100}%"><b>${d}</b></span>`).join('')}</div>
      ${caption ? `<p class="dr-caption">${caption}</p>` : ''}`;
  }

  function Action(where) {
    if (st.claimedToday) return `<div class="dr-done">${ICON('check')}<div><b>${t('dr.claimedToday')}</b>
      <small>${t('dr.comeBack', { time: `<span data-dr-countdown>${hms(Date.parse(st.nextResetAt) - DailyRewardAPI.now())}</span>` })}</small></div></div>`;
    const pts = rewardFor(st.todayDay).points;
    return `${claimError ? `<p class="dr-error" role="alert">${ICON('info')}${t('dr.error')}</p>` : ''}
      <button class="btn-gold lg dr-claim" data-dr-claim="${where}" ${claiming ? 'disabled aria-busy="true"' : ''}>
        ${claiming ? t('dr.claiming') : claimError ? t('common.retry') : t('dr.claimN', { n: pts })}</button>`;
  }

  // Reset and recovery rules, from config (shown on the card and in Rules)
  const resetRule = () => DAILY_REWARD_CONFIG.graceDays ? t('dr.rule3grace', { n: DAILY_REWARD_CONFIG.graceDays }) : t('dr.rule3');
  const recoveryRule = () => DAILY_REWARD_CONFIG.recoveryEnabled ? '' : t('dr.noRecovery');
  const RuleLine = () => `<p class="dr-rule">${ICON('info')}<span>${resetRule()} ${recoveryRule()}</span></p>`;
  const Extra = r => r.badge ? `<p class="badge-won">${ICON('medal')}${t('badge.' + r.badge)}</p>`
    : r.frame ? `<p class="badge-won">${ICON('frame')}${t('frame.' + r.frame)}</p>` : '';

  const Broken = () => st.streakBroken && !st.claimedToday ? `<p class="dr-broken" role="status">${ICON('flame')}${t('dr.broken')}</p>` : '';
  const Head = () => `<div class="dr-head">
      <div><h2>${ICON('gift')}${t('dr.title')}</h2><p class="sub">${t('dr.subtitle')}</p></div>
      <button class="link-btn" data-dr-rules>${ICON('info')}${t('dr.rules')}</button></div>`;

  /* ---------- home card ---------- */
  function renderCard() {
    if (!cardEl) return;
    if (!USER.loggedIn) {
      st = st || { schedule: dailyRewardSchedule(), cycleLength: DAILY_REWARD_CONFIG.cycleLength, todayDay: 1, currentStreak: 0, claimedToday: false };
      cardEl.innerHTML = `${Head()}${Strip()}<p class="dr-caption">${t('dr.loginHint')}</p>
        <a href="${ROUTES.login}" class="btn-gold lg">${ICON('lock')}${t('dr.loginToClaim')}</a>`;
      return;
    }
    if (phase === 'loading') { cardEl.innerHTML = `${Head()}<div class="skeleton" style="height:84px"></div><div class="skeleton" style="height:48px;margin-top:12px"></div>`; return; }
    if (phase === 'loadError') { cardEl.innerHTML = `${Head()}<p class="dr-error" role="alert">${ICON('info')}${t('dr.error')}</p>
      <button class="btn-outline lg" data-dr-reload>${ICON('refresh')}${t('common.retry')}</button>`; return; }
    cardEl.innerHTML = `${Head()}
      ${st.currentStreak ? `<span class="streak-chip">${ICON('flame')}${t('dr.streak', { n: st.currentStreak })}</span>` : ''}
      ${Broken()}${Strip()}${Track()}${RuleLine()}${Action('card')}`;
  }

  /* ---------- pop-up ---------- */
  function renderPopup() {
    const box = $('#drPopupBox'); if (!box || !st) return;
    if (lastClaim) {
      const { badge, frame } = lastClaim.reward;
      box.innerHTML = `<div class="dr-pop-hero win"><div class="big-coin">${PT('xl')}</div>
        <h2>${t('dr.success', { n: lastClaim.reward.points })}</h2>
        <p>${t('dr.streak', { n: lastClaim.currentStreak })}</p>
        ${badge ? `<p class="badge-won">${ICON('medal')}${t('dr.badgeEarned', { badge: t('badge.' + badge) })}</p>` : ''}
        ${frame ? `<p class="badge-won">${ICON('frame')}${t('dr.frameEarned', { frame: t('frame.' + frame) })}</p>` : ''}</div>
        ${Strip()}<button class="btn-gold lg" data-dr-close>${t('dr.great')}</button>`;
      return;
    }
    const r = rewardFor(st.todayDay);
    box.innerHTML = `<div class="dr-pop-hero"><span class="day-pill">${t('dr.day', { n: st.todayDay })}</span>
        <div class="big-coin">${r.badge ? ICON('medal', 'xl') : r.frame ? ICON('frame', 'xl') : PT('xl')}</div>
        <h2>${t('dr.title')}</h2><p class="reward-amt">+${t('common.pts', { n: r.points })}</p>
        ${Extra(r)}</div>
      ${Broken()}${Strip()}${Action('popup')}
      <div class="dr-pop-foot"><button class="link-btn" data-dr-close>${t('dr.later')}</button><button class="link-btn" data-dr-rules>${ICON('info')}${t('dr.rules')}</button></div>`;
  }
  function openPopup() {
    if (!$('#drPopup')) document.body.insertAdjacentHTML('beforeend',
      `<div class="modal" id="drPopup" role="dialog" aria-modal="true" aria-label="${t('dr.title')}"><div class="modal-box dr-pop" id="drPopupBox"></div></div>`);
    renderPopup(); openModal('drPopup');
    try { localStorage.setItem(POPUP_KEY, st.date); } catch (e) {}
  }

  /* ---------- rules ---------- */
  function openRules() {
    if (!$('#drRules')) document.body.insertAdjacentHTML('beforeend',
      `<div class="modal sheet" id="drRules" role="dialog" aria-modal="true" aria-label="${t('dr.rulesTitle')}"><div class="modal-box" id="drRulesBox"></div></div>`);
    const sched = (st && st.schedule) || dailyRewardSchedule(), n = sched.length;
    const ms = sched.filter(d => d.milestone);
    $('#drRulesBox').innerHTML = `<div class="sheet-head"><h2>${t('dr.rulesTitle')}</h2>
        <button class="icon-btn" aria-label="${t('common.close')}" onclick="closeModal('drRules')">${ICON('close')}</button></div>
      <ul class="rules">${[t('dr.rule1'), t('dr.rule2', { list: ms.map(d => d.day).join(', ') }), resetRule(), recoveryRule(), t('dr.rule4'), t('dr.rule5', { n })].filter(Boolean)
        .map(r => `<li>${r}</li>`).join('')}</ul>
      <table class="rules-table"><tbody>${ms.map(d => `<tr><th>${t('dr.day', { n: d.day })}</th><td>${PT('sm')}+${d.points}</td><td>${d.badge ? ICON('medal') + t('badge.' + d.badge) : d.frame ? ICON('frame') + t('frame.' + d.frame) : ''}</td></tr>`).join('')}
        <tr><th>${t('dr.otherDays')}</th><td colspan="2">${PT('sm')}${t('dr.otherDaysVal', { a: DAILY_REWARD_CONFIG.basePoints, s: DAILY_REWARD_CONFIG.dailyIncrease })}</td></tr></tbody></table>`;
    openModal('drRules');
  }

  /* ---------- actions ---------- */
  async function load() {
    phase = 'loading'; renderCard();
    try { st = await DailyRewardAPI.status(); phase = 'ready'; }
    catch (e) { phase = 'loadError'; if (e.code === 'UNAUTHENTICATED') { USER.loggedIn = false; } }
    renderCard(); renderPopup();
    return st;
  }

  async function claim(btn) {
    if (claiming || !st || st.claimedToday) return;
    claiming = true; claimError = false; renderCard(); renderPopup();
    try {
      const res = await DailyRewardAPI.claim(st.date);
      lastClaim = res;
      Object.assign(st, { canClaim: false, claimedToday: true, todayDay: res.day, currentStreak: res.currentStreak,
        streakBroken: false, nextResetAt: res.nextResetAt, balance: res.balance });
      if (res.reward.badge && !st.badges.includes(res.reward.badge)) st.badges.push(res.reward.badge);
      if (res.reward.frame) USER.frame = res.reward.frame;   // shown on Profile only (not equippable)
      USER.point = res.balance;
      claiming = false; renderCard(); renderPopup();
      coinBurst(btn); setPoints(res.balance);
      if (!$('#drPopup') || !$('#drPopup').classList.contains('show')) toast(t('dr.success', { n: res.reward.points }));
    } catch (e) {
      claiming = false;
      if (e.code === 'ALREADY_CLAIMED' || e.code === 'DAY_MISMATCH') { await load(); toast(t('dr.claimedToday')); }
      else if (e.code === 'UNAUTHENTICATED') { requireLogin(); }
      else claimError = true;
      renderCard(); renderPopup();
    }
  }

  function startTicker() {
    clearInterval(tick);
    tick = setInterval(() => {
      if (!st || !st.claimedToday) return;
      const left = Date.parse(st.nextResetAt) - DailyRewardAPI.now();
      if (left <= 0) { lastClaim = null; load(); return; }   // new Myanmar day → fresh status from server
      document.querySelectorAll('[data-dr-countdown]').forEach(el => { el.textContent = hms(left); });
    }, 1000);
  }

  document.addEventListener('click', e => {
    const c = e.target.closest('[data-dr-claim]'); if (c) return claim(c);
    if (e.target.closest('[data-dr-rules]')) return openRules();
    if (e.target.closest('[data-dr-reload]')) return load();
    if (e.target.closest('[data-dr-close]')) { closeModal('drPopup'); lastClaim = null; renderPopup(); }
  });

  async function mount(el) {
    cardEl = el;
    if (!USER.loggedIn) { renderCard(); return; }
    await load();
    startTicker();
    let seen = null; try { seen = localStorage.getItem(POPUP_KEY); } catch (e) {}
    if (st && st.canClaim && seen !== st.date) setTimeout(openPopup, 500);
  }

  return { mount, openRules, status: () => st };
})();
