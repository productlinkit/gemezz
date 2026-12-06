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

  // The reward goes up every day of the streak. An ordinary day (not in `milestones`) pays
  // basePoints + (day - 1) * dailyIncrease, so with 1 and 1: Day 1 = 1, Day 2 = 2 ... Day 6 = 6.
  // U9's brief says coins; we pay the existing Points instead. [TO CONFIRM: reward type]
  basePoints: 1,
  dailyIncrease: 1,

  // Milestone days pay a bigger amount and may unlock a badge (i18n "badge.<id>") or a profile frame (i18n "frame.<id>").
  // Badges and frames are only shown on Profile; players can't equip or choose them. [TO CONFIRM: milestone values]
  milestones: {
    7:  { points: 10, badge: 'week_warrior' },
    14: { points: 20, frame: 'gold_frame' },   // [TO CONFIRM: frame design]
    30: { points: 50, badge: 'monthly_legend' },
  },
  // [TO CONFIRM with Rizal] a ticket on some days (e.g. Day 3) so the reward can be used to join competitions.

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

// Points for an ordinary day of the streak
const dailyBasePoints = (day, cfg = DAILY_REWARD_CONFIG) => cfg.basePoints + (day - 1) * cfg.dailyIncrease;

// Full reward schedule derived from the table above: [{ day, points, badge, frame, milestone }]
const dailyRewardSchedule = (cfg = DAILY_REWARD_CONFIG) =>
  Array.from({ length: cfg.cycleLength }, (_, i) => {
    const day = i + 1, m = cfg.milestones[day];
    return { day, points: m ? m.points : dailyBasePoints(day, cfg), badge: (m && m.badge) || null, frame: (m && m.frame) || null, milestone: !!m };
  });
