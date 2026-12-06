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
  basePoints: 1,

  // Milestone days pay more and may unlock a badge (badge ids → i18n key "badge.<id>").
  milestones: {
    1:  { points: 2 },
    3:  { points: 3 },
    7:  { points: 5,  badge: 'week_warrior' },
    14: { points: 8 },
    30: { points: 15, badge: 'monthly_legend' },
  },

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
    return { day, points: m ? m.points : cfg.basePoints, badge: (m && m.badge) || null, milestone: !!m };
  });
