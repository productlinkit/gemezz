/* =========================================================
   DAILY LOGIN REWARD: API client (+ mock)
   Contract: docs/daily-reward-api.md
     DailyRewardAPI.status()  → GET  {apiBase}/daily-reward/status
     DailyRewardAPI.claim()   → POST {apiBase}/daily-reward/claim   (Idempotency-Key header)
   Both resolve to the server's JSON or reject with DailyRewardError { code, status }.
   The front-end never decides who may claim; it only shows what the server says.

   Mock QA switches (URL, mock mode only):
     ?mock=fresh      new player, nothing claimed
     ?mock=claimed    already claimed today
     ?mock=broken     last claim 3 days ago → streak broken
     ?mock=streak6    claimed Day 6 yesterday → today is the Day 7 milestone
     ?mock=error      the next claim fails once with a 503 (to test Retry)
     ?mockDays=1      pretend it is N days later (persists; ?mockDays=0 to reset)
   ========================================================= */
class DailyRewardError extends Error {
  constructor(code, status, body) { super(code); this.code = code; this.status = status; this.body = body; }
}

const DailyRewardAPI = (() => {
  const cfg = DAILY_REWARD_CONFIG;
  const OFFSET_MS = cfg.timezoneOffsetMinutes * 6e4;
  const DAY = 864e5;

  // ---------- shared helpers ----------
  // Myanmar calendar date "YYYY-MM-DD" for a timestamp
  const mmDate = ms => new Date(ms + OFFSET_MS).toISOString().slice(0, 10);
  const addDays = (date, n) => new Date(Date.parse(date + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
  // Next 00:00 Myanmar time as epoch ms
  const nextResetAt = ms => (Math.floor((ms + OFFSET_MS) / DAY) + 1) * DAY - OFFSET_MS;
  const idempotencyKey = (userId, date) => `daily-${userId}-${date}`;

  // ---------- real HTTP ----------
  async function http(method, path, headers = {}, body) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), cfg.requestTimeoutMs);
    try {
      const res = await fetch(cfg.apiBase + path, {
        method, credentials: 'include', signal: ctl.signal,
        headers: { Accept: 'application/json', 'Accept-Language': LANG, ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers },
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new DailyRewardError((json && json.error && json.error.code) || 'HTTP_' + res.status, res.status, json);
      return json;
    } catch (e) {
      if (e instanceof DailyRewardError) throw e;
      throw new DailyRewardError(e.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK', 0);
    } finally { clearTimeout(timer); }
  }
  const real = {
    status: () => http('GET', '/daily-reward/status'),
    claim: date => http('POST', '/daily-reward/claim', { 'Idempotency-Key': idempotencyKey(USER.id, date) }, { date }),
  };

  // ---------- mock server (localStorage) ----------
  const KEY = 'gz_mock_daily_' + USER.id;
  const params = new URLSearchParams(location.search);
  if (params.has('mockDays')) try { localStorage.setItem('gz_mock_days', params.get('mockDays')); } catch (e) {}
  const now = () => Date.now() + (+(localStorage.getItem('gz_mock_days') || 0)) * DAY;

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const blank = () => ({ lastClaimDate: null, streakDay: 0, badges: [], frames: [], receipts: {} });

  // QA presets
  const preset = params.get('mock');
  if (preset) {
    const today = mmDate(now());
    const set = { fresh: blank(),
      claimed: { ...blank(), lastClaimDate: today, streakDay: 4 },
      broken: { ...blank(), lastClaimDate: addDays(today, -3), streakDay: 5 } };
    const m = /^streak(\d+)$/.exec(preset);
    if (m) set[preset] = { ...blank(), lastClaimDate: addDays(today, -1), streakDay: Math.min(+m[1], cfg.cycleLength) };
    if (set[preset]) { save(set[preset]); USER.frame = null; saveUser(); }
    if (preset === 'error') sessionStorage.setItem('gz_mock_fail_once', '1');
  }
  // apply QA flags once, so a reload behaves like a real reload
  if (preset || params.has('mockDays')) {
    params.delete('mock'); params.delete('mockDays');
    history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : '') + location.hash);
  }

  const latency = () => new Promise(r => setTimeout(r, 350 + Math.random() * 300));

  // The rules the BACKEND must implement live here for the mock.
  function compute(s, ms) {
    const today = mmDate(ms), oldestKept = addDays(today, -1 - cfg.graceDays);   // graceDays: [TO CONFIRM: reset/recovery rules]
    const claimedToday = s.lastClaimDate === today;
    const continuing = !claimedToday && !!s.lastClaimDate && s.lastClaimDate >= oldestKept;
    const streakBroken = !claimedToday && !continuing && s.streakDay > 0;
    let currentStreak = claimedToday || continuing ? s.streakDay : 0;
    const todayDay = claimedToday ? s.streakDay : (continuing ? (s.streakDay % cfg.cycleLength) + 1 : 1);
    return { today, claimedToday, streakBroken, currentStreak, todayDay };
  }
  function statusBody(s, ms) {
    const c = compute(s, ms);
    return {
      serverTime: new Date(ms).toISOString(),
      date: c.today,
      timezone: 'Asia/Yangon',
      nextResetAt: new Date(nextResetAt(ms)).toISOString(),
      canClaim: !c.claimedToday,
      claimedToday: c.claimedToday,
      todayDay: c.todayDay,
      currentStreak: c.currentStreak,
      streakBroken: c.streakBroken,
      previousStreak: c.streakBroken ? s.streakDay : null,
      cycleLength: cfg.cycleLength,
      schedule: dailyRewardSchedule(),
      balance: USER.point,
      badges: s.badges,
      frames: s.frames || [],
      graceDays: cfg.graceDays,
      recoveryEnabled: cfg.recoveryEnabled,
    };
  }

  const mock = {
    async status() {
      await latency();
      if (!USER.loggedIn) throw new DailyRewardError('UNAUTHENTICATED', 401);
      return statusBody(load() || blank(), now());
    },
    async claim(date) {
      await latency();
      if (!USER.loggedIn) throw new DailyRewardError('UNAUTHENTICATED', 401);
      if (sessionStorage.getItem('gz_mock_fail_once')) {
        sessionStorage.removeItem('gz_mock_fail_once');
        throw new DailyRewardError('SERVICE_UNAVAILABLE', 503);
      }
      const s = load() || blank(), ms = now(), key = idempotencyKey(USER.id, date);
      // Same key again (double tap / retry after a lost response) → same answer, no second payout
      if (s.receipts[key]) return { ...s.receipts[key], replayed: true };
      const c = compute(s, ms);
      if (date !== c.today) throw new DailyRewardError('DAY_MISMATCH', 409, statusBody(s, ms));
      if (c.claimedToday) throw new DailyRewardError('ALREADY_CLAIMED', 409, statusBody(s, ms));

      const reward = dailyRewardSchedule()[c.todayDay - 1];
      s.lastClaimDate = c.today; s.streakDay = c.todayDay;
      if (reward.badge && !s.badges.includes(reward.badge)) s.badges.push(reward.badge);
      s.frames = s.frames || [];
      if (reward.frame && !s.frames.includes(reward.frame)) { s.frames.push(reward.frame); USER.frame = reward.frame; }
      USER.point += reward.points; saveUser();
      const body = {
        claimId: 'mock-' + c.today + '-' + Math.random().toString(36).slice(2, 8),
        date: c.today, day: c.todayDay,
        reward: { points: reward.points, badge: reward.badge, frame: reward.frame },
        balance: USER.point,
        currentStreak: c.todayDay,
        streakWasReset: c.streakBroken,
        nextResetAt: new Date(nextResetAt(ms)).toISOString(),
        replayed: false,
      };
      // keep only today's receipt; older ones can't be replayed anyway
      s.receipts = { [key]: body };
      save(s);
      return body;
    },
  };

  const impl = cfg.useMock ? mock : real;
  return {
    status: () => impl.status(),
    // `date` = the server date from the last status call, so a claim made a second after midnight
    // can't silently count for the wrong day (server answers DAY_MISMATCH and we refresh).
    claim: date => impl.claim(date),
    now: () => (cfg.useMock ? now() : Date.now()),
    mmDate,
  };
})();
