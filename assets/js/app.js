/* =========================================================
   GEMEZZ: shared layout + components
   Each page calls  Shell({...})  then renders its own content.
   Needs: data.js, i18n.js (loaded before this file).
   ========================================================= */
const $ = s => document.querySelector(s);
const qs = k => new URLSearchParams(location.search).get(k);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ROUTES = {
  home: 'index.html', competition: 'competition.html', winner: 'competition-winner.html',
  reward: 'reward.html', rewardDetail: id => `reward-detail.html?id=${id}`,
  leaders: 'leaderboard.html', games: c => `games.html?category=${encodeURIComponent(c)}`, allGames: 'games.html',
  game: id => `game-detail.html?id=${id}`, gameLeaderboard: id => `game-leaderboard.html?id=${id}`,
  search: 'search.html', notif: 'notification.html', login: 'login.html', profile: 'profile.html',
  register: 'register.html', forgot: 'forgot-password.html', editProfile: 'edit-profile.html',
};

/* ---------- Icons (inline SVG, replaces Font Awesome + Lottie) ---------- */
const ICON_PATHS = {
  home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="16" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.5" r="1" fill="currentColor"/>',
  podium: '<path d="M9 21V9h6v12M3 21v-7h6M15 21v-9h6v9M2 21h20"/><path d="m12 3 .9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2L9.1 5l2-.3z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="8" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="8" cy="16" r="1.4" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s0 4 4 4M12 8s1.5-5 4-4 0 4-4 4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
  logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  flame: '<path d="M12 3s5 4.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 1.5-4s.5 2 2 2.5C10 8 12 3 12 3z"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 3h4l2 5M15.5 10 18 3h-4l-2 5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  resume: '<path d="M8 5v14l11-7z"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>',
  frame: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3"/><path d="M7 18c1.2-2 2.9-3 5-3s3.8 1 5 3"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v1h18v-1a2 2 0 0 1 0-4 2 2 0 0 1 0-4V7H3z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
};
const ICON = (name, cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;
// Points icon: a gold star, so Points never look like competition tickets (ICON('ticket')) and there is still no coin
const PT = (cls = '') => `<svg class="pt ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path class="pt-body" d="M12 2.2l2.95 6 6.6.95-4.78 4.66 1.13 6.57L12 17.27l-5.9 3.11 1.13-6.57L2.45 9.15l6.6-.95Z"/><circle class="pt-star" cx="9.4" cy="9.9" r="1.35"/></svg>`;

/* ---------- Language switch: both languages visible, the current one highlighted ---------- */
const LangSwitch = () => `<div class="lang-seg" role="group" aria-label="${t('pf.language')}">${[['en', 'EN'], ['my', 'မြန်မာ']]
  .map(([l, n]) => `<button lang="${l}" data-lang="${l}" aria-pressed="${LANG === l}">${n}</button>`).join('')}</div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]'); if (b && b.dataset.lang !== LANG) setLang(b.dataset.lang);
});

// Competition entry fee in Gemezz tickets. 0 = free. [TO CONFIRM: fee amount]
const EntryFee = c => `<span class="fee">${t('comp.fee')}: <b>${c.entryTickets ? ICON('ticket', 'tk') + t('comp.tickets', { n: c.entryTickets }) : t('comp.free')}</b></span>`;

// "My rank #4" on tournament cards; nothing for guests or players without a score yet
const MyRank = c => USER.loggedIn && c.myRank ? `<span class="rank-pill">${ICON('podium')}${t('comp.myRank', { n: c.myRank })}</span>` : '';

/* ---------- Shell ---------- */
function Shell({ nav = null, back = null, title = '', bottomNav = true, float = false } = {}) {
  const initials = USER.loggedIn ? USER.name.split(' ').map(w => w[0]).slice(0, 2).join('') : '';
  const top = `
  <header class="header"><div class="wrap">
    ${back !== null
      ? `<a href="${back}" class="icon-btn" aria-label="${t('common.back')}" onclick="if(history.length>1&&document.referrer){history.back();return false}">${ICON('back')}</a><h1 class="head-title">${esc(title)}</h1>`
      : `<a href="${ROUTES.home}" class="logo"><picture><source srcset="assets/images/logo-gemezz-header.png" media="(prefers-reduced-motion: reduce)"><img src="assets/images/logo-gemezz-header.gif" alt="Gemezz" width="66" height="30"></picture></a>`}
    <div class="head-right">
      ${LangSwitch()}
      ${USER.loggedIn
        ? `<a href="${ROUTES.profile}" class="points-pill">${PT()}<span class="sr-only">${t('common.points')}</span><b id="hdrPoints">${fmt(USER.point)}</b><span class="pill-sep" aria-hidden="true"></span>${ICON('ticket', 'tk')}<span class="sr-only">${t('common.tickets')}</span><b id="hdrTickets">${fmt(USER.tickets || 0)}</b></a>
           <a href="${ROUTES.profile}" class="avatar-btn" aria-label="${t('nav.profile')}"><span${USER.avatar && window.Avatar ? ' class="has-av"' : ''}>${USER.avatar && window.Avatar ? Avatar(USER.avatar) : esc(initials)}</span></a>`
        : `<a href="${ROUTES.login}" class="btn-gold sm">${t('auth.login')}</a>`}
    </div>
  </div></header>`;
  document.body.insertAdjacentHTML('afterbegin', top);
  // the animated logo plays for 5 s, then the still version takes over (WCAG 2.2.2)
  const logo = document.querySelector('.header .logo img');
  if (logo) setTimeout(() => { logo.src = 'assets/images/logo-gemezz-header.png'; logo.width = 66; logo.height = 30; }, 5000);

  if (bottomNav) document.body.insertAdjacentHTML('beforeend', BottomNav(nav));
  else document.body.classList.add('no-nav');

  if (float) document.body.insertAdjacentHTML('beforeend',
    `<footer class="site-foot"><a href="https://linkit360.com/contact-us/" target="_blank" rel="noopener">© Gemezz by LinkIT</a></footer>`);

  initIntro();
  initLoginModal();
  applyI18n();
}

function BottomNav(active) {
  const items = [['home', ROUTES.home, 'home'], ['competition', ROUTES.competition, 'trophy'], ['games', ROUTES.allGames, 'gamepad'],
    ['leaderboard', ROUTES.leaders, 'podium'], ['profile', USER.loggedIn ? ROUTES.profile : ROUTES.login, 'user']];
  return `<nav class="bottom-nav" aria-label="Main"><div class="wrap">${items.map(([k, href, ic]) =>
    `<a href="${href}" class="item-nav${k === 'games' ? ' center' : ''}${active === k ? ' active' : ''}"${active === k ? ' aria-current="page"' : ''}>
      <span class="ico">${ICON(ic)}</span><span class="lbl">${t('nav.' + k)}</span></a>`).join('')}</div></nav>`;
}

/* ---------- Toast ---------- */
function toast(msg, ms = 2600) {
  let el = $('#toast');
  if (!el) { document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast" role="status" aria-live="polite"></div>'); el = $('#toast'); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), ms);
}

/* ---------- Modals ---------- */
// Focus the dialog itself (not its first button) so screen readers land in it without a stray focus ring
// Modals: focus moves into the box, Tab stays inside, closing returns focus to the opener
function openModal(id) {
  const m = document.getElementById(id);
  if (!m.classList.contains('show')) m._opener = document.activeElement;
  m.classList.add('show');
  const box = m.querySelector('.modal-box'); box.tabIndex = -1; box.focus({ preventScroll: true });
}
function closeModal(id) {
  const m = document.getElementById(id); if (!m.classList.contains('show')) return;
  m.classList.remove('show');
  if (m._opener && document.contains(m._opener)) m._opener.focus({ preventScroll: true });
}
document.addEventListener('keydown', e => {
  const open = [...document.querySelectorAll('.modal.show')].pop(); if (!open) return;
  if (e.key === 'Escape') return closeModal(open.id);
  if (e.key !== 'Tab') return;
  const f = [...open.querySelectorAll('a[href],button:not(:disabled),select:not(:disabled),input:not(:disabled),[tabindex="0"]')].filter(el => el.offsetParent);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === open.querySelector('.modal-box'))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// Tab rows (role=tablist): click or arrow keys select a tab
function bindTabs(list, onPick) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = tb => { tabs.forEach(x => { x.setAttribute('aria-selected', x === tb); x.tabIndex = x === tb ? 0 : -1; }); onPick(tb.dataset.t); };
  tabs.forEach(x => { x.tabIndex = x.getAttribute('aria-selected') === 'true' ? 0 : -1; });
  list.addEventListener('click', e => { const tb = e.target.closest('[role="tab"]'); if (tb) select(tb); });
  list.addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null; if (n === null) return;
    const tb = tabs[(n + tabs.length) % tabs.length]; tb.focus(); select(tb);
  });
}

/* Intro (how to play), opened from Profile */
function initIntro() {
  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal" id="modalIntro" role="dialog" aria-modal="true"><div class="modal-box">
    <div style="overflow:hidden"><div class="intro-track" id="introTrack">${[1,2,3,4].map(n => `<img src="${IMG(`intro-${n}.png`)}" alt="" loading="lazy">`).join('')}</div></div>
    <div class="intro-foot"><button class="btn-ghost" id="introSkip">${t('intro.skip')}</button><div class="dots" id="introDots">${'<span></span>'.repeat(4)}</div><button class="btn-gold sm" id="introNext">${t('intro.next')}</button></div>
  </div></div>`);
  let i = 0;
  const go = n => { i = n; $('#introTrack').style.transform = `translateX(-${i * 100}%)`;
    [...$('#introDots').children].forEach((d, k) => d.classList.toggle('on', k === i));
    $('#introNext').textContent = i === 3 ? t('intro.finish') : t('intro.next'); };
  window.openIntro = () => { go(0); openModal('modalIntro'); };
  $('#introNext').onclick = () => i < 3 ? go(i + 1) : closeModal('modalIntro');
  $('#introSkip').onclick = () => closeModal('modalIntro');
  $('#modalIntro').onclick = e => { if (e.target.id === 'modalIntro') closeModal('modalIntro'); };
}

/* "Login To Play" modal (Play while logged out) */
function initLoginModal() {
  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal" id="modalLogin" role="dialog" aria-modal="true"><div class="modal-box login-box">
    <button class="icon-btn x" aria-label="${t('common.close')}" onclick="closeModal('modalLogin')">${ICON('close')}</button>
    <img src="assets/images/logo-gemezz.png" alt="Gemezz" width="160" height="73">
    <p>${t('login.modal')}</p>
    <a href="${ROUTES.login}" class="btn-gold">${t('login.toPlay')}</a>
  </div></div>`);
  $('#modalLogin').onclick = e => { if (e.target.id === 'modalLogin') closeModal('modalLogin'); };
}
function requireLogin(e) {
  if (USER.loggedIn) return true;
  if (e) e.preventDefault();
  openModal('modalLogin');
  return false;
}

/* ---------- Recently played (used by the randomizer) ---------- */
const RECENT_KEY = 'gz_recent_games';
const recentGames = () => { try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch (e) { return []; } };
function recordPlay(id) {
  const list = [id, ...recentGames().filter(x => x !== id)].slice(0, 10);
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (e) {}
}
// Single entry point for launching a game
function playGame(g, e) {
  if (!requireLogin(e)) return;
  if (e) e.preventDefault();
  recordPlay(g.id);
  if (g.url) { location.href = g.url; return; }
  // TODO: game launch URLs are not in the data yet → open the detail page and show "starting"
  if (!/game-detail\.html/.test(location.pathname)) location.href = ROUTES.game(g.id) + '&play=1';
  else toast(t('gd.launching', { name: g.name }));
}

/* ---------- Components ---------- */
const Ribbons = g => {
  const r = [];
  if (inActiveCompetition(g)) r.push(['event', t('tag.event')]);
  if (g.isNew) r.push(['new', t('tag.new')]);
  if (g.isHot) r.push(['hot', t('tag.hot')]);
  return r.length ? `<div class="ribbons">${r.slice(0, 2).map(([k, l]) => `<span class="ribbon ${k}">${l}</span>`).join('')}</div>` : '';
};

// One card template for every game, everywhere
const GameCard = (g, sub) => `
  <article class="game-card">
    <a href="${ROUTES.game(g.id)}" class="thumb" tabindex="-1" aria-hidden="true"><img src="${g.icon}" alt="" loading="lazy" width="258" height="161">${Ribbons(g)}</a>
    <div class="game-meta">
      <a href="${ROUTES.game(g.id)}" class="txt"><h3>${esc(g.name)}</h3><small>${t('cat.' + (sub || g.genre))}</small></a>
      <button class="play-fab" data-play="${g.id}" aria-label="${t('common.play')} ${esc(g.name)}">${ICON('play')}</button>
    </div>
  </article>`;

// Poster card for the Trending slideshow: key art, rank, name over the art, gold Play bar
const TrendCard = (g, i) => `
  <article class="trend-card">
    <a href="${ROUTES.game(g.id)}" class="poster"><img src="${g.art}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}">${Ribbons(g)}
      <span class="rank-no">#${i + 1}</span>
      <span class="poster-info"><b>${esc(g.name)}</b><small>${t('cat.' + g.genre)}</small></span></a>
    <button class="btn-gold sm trend-play" data-play="${g.id}">${ICON('play')}${t('common.play')}</button>
  </article>`;

// Auto-advancing slideshow on a scroll-snap row. Swipe works natively; touching it pauses auto-advance.
// `auto: false` makes it a swipe-only row with dots. The slide nearest the centre gets .is-active; `dots` (optional) shows the position; `middle` starts on the centre slide.
// WCAG 2.2.2: a pause button (shown only on keyboard focus) stops auto-play and freezes animated GIFs when `freezeGifs`;
// hovering, focusing or touching the slideshow also pauses it.
function Slider(track, { dots = null, interval = 4000, middle = false, freezeGifs = false, auto = true } = {}) {
  const items = [...track.children]; if (!items.length) return;
  if (dots) {
    dots.innerHTML = items.map(() => '<span></span>').join('');
    const wrap = document.createElement('div'); wrap.className = 'slide-ctl';
    dots.before(wrap); wrap.append(dots);
    if (auto && !reducedMotion()) wrap.insertAdjacentHTML('beforeend', `<button class="pause" aria-pressed="false" aria-label="${t('common.pauseSlides')}">${ICON('pause')}</button>`);
  }
  const btn = dots && dots.parentNode.querySelector('.pause');
  let idx = 0, timer = null, resume = null, stopped = false, held = false;
  const freeze = on => {
    if (!freezeGifs) return;
    track.querySelectorAll('img').forEach(img => {
      const c = img.nextElementSibling && img.nextElementSibling.tagName === 'CANVAS' ? img.nextElementSibling : null;
      if (on && !c && img.complete && img.naturalWidth) {
        const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
        cv.getContext('2d').drawImage(img, 0, 0); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', img.alt);
        img.after(cv); img.hidden = true;
      } else if (!on && c) { c.remove(); img.hidden = false; }
    });
  };
  const go = i => {
    idx = (i + items.length) % items.length; const it = items[idx];
    track.scrollTo({ left: it.offsetLeft - (track.clientWidth - it.offsetWidth) / 2, behavior: 'smooth' });
  };
  const mark = () => {
    const c = track.scrollLeft + track.clientWidth / 2; let best = 0, bd = Infinity;
    items.forEach((it, i) => { const d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
    idx = best;
    items.forEach((it, i) => it.classList.toggle('is-active', i === best));
    if (dots) [...dots.children].forEach((d, i) => d.setAttribute('aria-current', i === best));
  };
  const start = () => { clearInterval(timer); if (auto && !reducedMotion() && !document.hidden && !stopped && !held) timer = setInterval(() => go(idx + 1), interval); };
  const pause = () => { clearInterval(timer); clearTimeout(resume); resume = setTimeout(start, interval * 1.5); };
  if (btn) btn.onclick = () => {
    stopped = !stopped; btn.setAttribute('aria-pressed', stopped);
    btn.setAttribute('aria-label', t(stopped ? 'common.playSlides' : 'common.pauseSlides'));
    btn.innerHTML = ICON(stopped ? 'resume' : 'pause'); freeze(stopped);
    stopped ? clearInterval(timer) : start();
  };
  const hold = on => { held = on; on ? clearInterval(timer) : start(); };
  track.addEventListener('mouseenter', () => hold(true)); track.addEventListener('mouseleave', () => hold(false));
  track.addEventListener('focusin', () => hold(true)); track.addEventListener('focusout', () => hold(false));
  let raf = 0;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); }, { passive: true });
  track.addEventListener('pointerdown', pause);
  track.addEventListener('touchstart', pause, { passive: true });
  document.addEventListener('visibilitychange', start);
  if (middle) { const it = items[items.length >> 1]; track.scrollLeft = it.offsetLeft - (track.clientWidth - it.offsetWidth) / 2; }
  mark(); start();
}

// Delegated Play handler for any [data-play] button
document.addEventListener('click', e => {
  const b = e.target.closest('[data-play]'); if (!b) return;
  const g = gameById(b.dataset.play); if (g) playGame(g, e);
});

// A player's badges as small medals (needs customize.config.js; plain text fallback without it)
const LeaderBadges = () => '';   // the leaderboard shows frames only, not badges
// Avatar with the player's frame; falls back to the photo for players without an avatar
const LeaderAvatar = (l, cls = '') => l.avatar && window.AvatarFrame
  ? AvatarFrame(l.frame || null, 'lb-av ' + cls, l.avatar)
  : `<img class="av" src="${l.img}" alt="" loading="lazy" width="44" height="44">`;

const LeaderRow = (l, i) => `
  <li class="${i < 3 ? 'top' + (i + 1) : ''}"><span class="pos">${i + 1}</span>${LeaderAvatar(l)}
  <div class="lb-name"><h3>${esc(l.name)}</h3>${LeaderBadges(l) || `<small>${t('lb.subscribed')}</small>`}</div>
  <span class="lb-point">${PT('sm')}${fmt(l.point)}</span></li>`;

const RewardCard = r => `
  <article class="reward-item">
    <a href="${ROUTES.rewardDetail(r.id)}"><img src="${r.img}" alt="${esc(r.name)}" loading="lazy"></a>
    <div class="body"><div><h3>${esc(r.name)}</h3><div class="price">${PT('sm')}${fmt(r.price)}</div></div>
    <a href="${ROUTES.rewardDetail(r.id)}" class="btn-gold xs">${t('rw.redeem')}</a></div>
  </article>`;

// Chip row. `cats` = list of category names, 'All' adds an "All" chip.
const CategoryPills = (active, onPick, { cats = CATEGORIES.map(c => c.name), id = 'catSlider' } = {}) => {
  const html = cats.map(c => `<button class="chip${c === active ? ' active' : ''}" data-cat="${esc(c)}" aria-pressed="${c === active}">${c === 'All' ? t('common.all') : t('cat.' + c)}</button>`).join('');
  setTimeout(() => {
    const el = document.getElementById(id); if (!el) return;
    el.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return;
      el.querySelectorAll('.chip').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
      onPick(b.dataset.cat); });
  });
  return html;
};

/* ---------- Dates and countdown ---------- */
const pad2 = n => String(n).padStart(2, '0');
// Date in Myanmar time with translated month names (browsers have no Burmese month names): "6 Dec" / "ဒီဇင်ဘာ 6", optional ", 00:00"
const fmtDay = (ms, time = false) => {
  const d = new Date(ms + MMT_MS), mon = t('month.' + (d.getUTCMonth() + 1)), day = d.getUTCDate();
  return (LANG === 'my' ? `${mon} ${day}` : `${day} ${mon}`) + (time ? `, ${pad2(d.getUTCHours())}:${pad2(d.getUTCMinutes())}` : '');
};
function splitTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
}
// Every countdown uses Days : Hrs : Min : Sec. Inline text drops Days while it is 0.
const hms = ms => { const x = splitTime(ms); return (x.d ? [['d', x.d]] : []).concat([['h', x.h], ['m', x.m], ['s', x.s]]).map(([u, v]) => `${pad2(v)} ${t('units.' + u)}`).join(' '); };
const Countdown = (until, label, cls = '') => `<div class="countdown ${cls}" role="timer" aria-label="${label}" data-until="${until}"><span class="lbl">${label}</span>
  ${['d', 'h', 'm', 's'].map(u => `<div class="cd-box"><b data-cd="${u}">00</b><small>${t('units.' + u)}</small></div>`).join('')}</div>`;
// One timer for every .countdown on the page; onEnd runs when one reaches zero (e.g. to re-render)
let cdTimer = null;
function startCountdowns(onEnd) {
  clearInterval(cdTimer);
  const tick = () => document.querySelectorAll('.countdown[data-until]').forEach(el => {
    const left = +el.dataset.until - Date.now();
    if (left <= 0 && onEnd && !el.dataset.ended) { el.dataset.ended = 1; onEnd(); return; }
    const x = splitTime(left);
    for (const u of ['d', 'h', 'm', 's']) {
      const b = el.querySelector(`[data-cd="${u}"]`), v = pad2(x[u]);
      if (b.textContent === v) continue;
      const first = b.textContent === '00' && !b.dataset.set; b.dataset.set = 1; b.textContent = v;
      if (u !== 's' && !first) { b.classList.remove('tick'); void b.offsetWidth; b.classList.add('tick'); }
    }
  });
  tick(); cdTimer = setInterval(tick, 1000);
}

/* ---------- Points pill + coin burst ---------- */
function setPoints(n) {
  const el = $('#hdrPoints'); if (!el) return;
  const from = +el.textContent.replace(/\D/g, '') || 0;
  if (reducedMotion() || from === n) { el.textContent = fmt(n); return; }
  const t0 = performance.now(), dur = 700;
  const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = fmt(Math.round(from + (n - from) * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
  el.closest('.points-pill').classList.remove('bump'); void el.offsetWidth; el.closest('.points-pill').classList.add('bump');
}
function coinBurst(fromEl, count = 18) {
  if (reducedMotion() || !fromEl) return;
  const r = fromEl.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const target = $('#hdrPoints') && $('#hdrPoints').getBoundingClientRect();
  const layer = document.createElement('div'); layer.className = 'burst-layer'; document.body.appendChild(layer);
  for (let i = 0; i < count; i++) {
    const c = document.createElement('span'); c.className = i % 3 ? 'burst-coin' : 'burst-spark';
    const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 90;
    c.style.cssText = `left:${cx}px;top:${cy}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 40}px;` +
      (target ? `--tx:${target.left + 10 - cx}px;--ty:${target.top + 10 - cy}px;` : '--tx:0px;--ty:-200px;') + `animation-delay:${i * 18}ms`;
    layer.appendChild(c);
  }
  setTimeout(() => layer.remove(), 1600);
}
