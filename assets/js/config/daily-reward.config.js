/* =========================================================
   DAILY LOGIN REWARD: business config
   Change reward values here and nowhere else.
   The backend must use the same table (see docs/daily-reward-api.md);
   in production the server sends it back in GET /status, so the
   front-end always shows what the server will actually pay.
   ========================================================= */
const DAILY_REWARD_CONFIG = {
  // Length of one streak cycle. After the last day, the next claim is Day 1 again.
  cycleLength: 30,

  // Points paid on an ordinary day (any day not listed in `milestones`).
  // U9's brief says coins; we pay the existing Points instead. [TO CONFIRM: reward type]
  basePoints: 1,

  // Milestone days pay more and may unlock a badge (i18n "badge.<id>") or a profile frame (i18n "frame.<id>").
  // Point amounts are placeholders. [TO CONFIRM: milestone values]
  milestones: {
    1:  { points: 2 },
    3:  { points: 3 },
    7:  { points: 5,  badge: 'week_warrior' },
    14: { points: 8,  frame: 'gold_frame' },   // [TO CONFIRM: frame design]
    30: { points: 15, badge: 'monthly_legend' },
  },

  // Streak reset and recovery. U9 has not defined these. [TO CONFIRM: reset/recovery rules]
  // graceDays: days in a row a player may miss and keep the streak. 0 = missing one day resets to Day 1.
  graceDays: 0,
  // recoveryEnabled: let a player restore a broken streak. Off until U9 says how (no coins or gems allowed).
  recoveryEnabled: false,

  // A "day" starts at 00:00 Myanmar time (UTC+6:30). Minutes east of UTC.
  timezoneOffsetMinutes: 390,

  // API wiring. Set useMock:false once the backend endpoints are live.
  useMock: true,
  apiBase: '/api/v1',
  requestTimeoutMs: 8000,
};

// Full reward schedule derived from the table above: [{ day, points, badge, milestone }]
const dailyRewardSchedule = (cfg = DAILY_REWARD_CONFIG) =>
  Array.from({ length: cfg.cycleLength }, (_, i) => {
    const day = i + 1, m = cfg.milestones[day];
    return { day, points: m ? m.points : cfg.basePoints, badge: (m && m.badge) || null, frame: (m && m.frame) || null, milestone: !!m };
  });
