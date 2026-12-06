# Daily Login Reward: API contract

For the backend developer. The front-end is built against this contract and currently runs on a mock
(`assets/js/api/daily-reward.js`, `useMock: true` in `assets/js/config/daily-reward.config.js`).
To go live: implement the two endpoints below, then set `useMock: false` (and `apiBase` if it isn't `/api/v1`).

**The server is the only authority.** The client never decides whether a claim is allowed, which day it is, or how many points are paid.

---

## 1. Business rules

| Rule | Value |
|---|---|
| Reward unit | Existing Points balance. No new currency. |
| Claims per user per day | Exactly 1 |
| Day boundary | 00:00 Myanmar time (UTC+06:30, `Asia/Yangon`). Use the server clock, never the client's. |
| Streak continues | The last claim was on the previous Myanmar date, or up to `graceDays` dates before that |
| Streak resets | The last claim is older than that. The next claim is Day 1. With `graceDays: 0` (default), missing one day resets. [TO CONFIRM: reset/recovery rules] |
| Recovery | `recoveryEnabled: false`: a broken streak can't be restored. [TO CONFIRM: reset/recovery rules] |
| Cycle | 30 days. After Day 30 the next consecutive claim is Day 1 again. |
| Payout | Goes up every day of the streak: an ordinary day pays `basePoints + (day - 1) * dailyIncrease` (1 and 1, so Day N pays N). Milestones pay a bigger amount (table below). |
| Badges | Day 7 → `week_warrior`, Day 30 → `monthly_legend`. Granted once; re-earning in a later cycle has no extra effect. |
| Profile frame | Day 14 → `gold_frame`, shown on the player's Profile. Granted once. Players can't equip or choose badges or frames (profile customization is an ADDITIONAL feature). [TO CONFIRM: frame design] |

Default reward table (the business team edits `assets/js/config/daily-reward.config.js`; the server must load the **same** values, for example from a shared JSON or admin setting):

| Day | Points | Badge / frame |
|---|---|---|
| 1 to 6 | 1, 2, 3, 4, 5, 6 | none |
| 7 | 10 | badge `week_warrior` |
| 8 to 13 | 8 to 13 | none |
| 14 | 20 | frame `gold_frame` |
| 15 to 29 | 15 to 29 | none |
| 30 | 50 | badge `monthly_legend` |

Points replace the coins in U9's brief, and the amounts are placeholders. [TO CONFIRM: reward type] [TO CONFIRM: milestone values]

### Streak algorithm (reference)

```
today      = myanmar_date(server_now)          # YYYY-MM-DD in Asia/Yangon
yesterday  = today - 1 day
row        = daily_reward_state[user]           # last_claim_date, streak_day

if row.last_claim_date == today:       already claimed
elif row.last_claim_date >= today - (1 + grace_days): day = (row.streak_day % cycle_length) + 1
else:                                  day = 1   (streak_broken = row.streak_day > 0)
```

---

## 2. Endpoints

All requests are authenticated by the existing session cookie (or bearer token, whichever the portal uses).
`Accept-Language: en | my` is sent; nothing in the responses needs translating (the client translates codes).

### `GET /api/v1/daily-reward/status`

Returns everything the home card and pop-up need. It is safe to call often.

**200 OK**
```json
{
  "serverTime": "2026-12-05T10:15:00.000Z",
  "date": "2026-12-05",
  "timezone": "Asia/Yangon",
  "nextResetAt": "2026-12-05T17:30:00.000Z",
  "canClaim": true,
  "claimedToday": false,
  "todayDay": 4,
  "currentStreak": 3,
  "streakBroken": false,
  "previousStreak": null,
  "cycleLength": 30,
  "schedule": [
    { "day": 1, "points": 1, "badge": null, "frame": null, "milestone": false },
    { "day": 2, "points": 2, "badge": null, "frame": null, "milestone": false }
  ],
  "balance": 1250,
  "badges": ["week_warrior"],
  "frames": [],
  "graceDays": 0,
  "recoveryEnabled": false
}
```

| Field | Meaning |
|---|---|
| `date` | Current Myanmar date. The client sends it back on claim. |
| `nextResetAt` | Next 00:00 Myanmar time (ISO UTC). Drives the "next reward in" countdown. |
| `todayDay` | The streak day that today's claim pays (or paid, if already claimed). |
| `currentStreak` | Consecutive days claimed up to now. It is 0 if the streak is broken and today isn't claimed yet. |
| `streakBroken` / `previousStreak` | `true` and the old streak length when the user missed a day (used for the "streak reset" message). |
| `schedule` | Full table, all `cycleLength` entries. The client renders from this, not from its own config. |
| `balance` | User's Points after any claim. |
| `frames` | Profile frames the user owns |
| `graceDays` / `recoveryEnabled` | Reset and recovery settings. The client builds the rules text from these. |

### `POST /api/v1/daily-reward/claim`

**Headers**
```
Idempotency-Key: daily-{userId}-{date}
Content-Type: application/json
```
**Body**
```json
{ "date": "2026-12-05" }
```

**200 OK**: claim applied (or replayed, see idempotency below)
```json
{
  "claimId": "clm_8f3a1c",
  "date": "2026-12-05",
  "day": 4,
  "reward": { "points": 4, "badge": null, "frame": null },
  "balance": 1254,
  "currentStreak": 4,
  "streakWasReset": false,
  "nextResetAt": "2026-12-05T17:30:00.000Z",
  "replayed": false
}
```

---

## 3. Idempotency and anti-cheat (must-haves)

1. **One claim per user per Myanmar date, enforced in the database.** Use a unique index on `(user_id, claim_date)` in a `daily_reward_claims` table. Insert the claim row, credit the points and update the streak in **one transaction**. A concurrent second request then fails on the unique index instead of paying twice.
2. **Idempotency-Key.** If a request arrives with a key that has already succeeded, return the **stored 200 response** with `"replayed": true`. Do not pay again. This covers double taps and retries after a lost response. Keep keys for at least 48 hours.
3. **Server time only.** Ignore any client time. The `date` in the body is only checked against the server's current Myanmar date (see `DAY_MISMATCH`).
4. **Points are credited server-side** through the same ledger as other Points, with a reason such as `daily_login_reward` and the `claimId`, so finance and audit can trace them.
5. Rate-limit the claim endpoint per user (for example 10 requests per minute) → `429`.
6. Optional: refuse claims for users whose subscription is inactive (`403 NOT_ELIGIBLE`) if the business wants rewards only for paying subscribers. **Decision needed.**

---

## 4. Errors

Error body shape:
```json
{ "error": { "code": "ALREADY_CLAIMED", "message": "Already claimed today" }, "status": { "...same as GET /status..." } }
```

| HTTP | `error.code` | When | Client behaviour |
|---|---|---|---|
| 401 | `UNAUTHENTICATED` | No or expired session | Shows the login modal |
| 403 | `NOT_ELIGIBLE` | (optional) not an active subscriber | Shows the error state |
| 409 | `ALREADY_CLAIMED` | A claim for today already exists (different key) | Re-fetches status and shows "claimed today". Include `status` in the body. |
| 409 | `DAY_MISMATCH` | Body `date` ≠ server's Myanmar date (claim sent across midnight) | Re-fetches status; the user can claim the new day |
| 429 | `RATE_LIMITED` | Too many requests | Error state with Retry |
| 5xx | `SERVICE_UNAVAILABLE` etc. | Anything else | Error state with Retry. The retry reuses the same Idempotency-Key, so it is safe. |

Client-side codes (no HTTP): `TIMEOUT` (8 s) and `NETWORK` show the same Retry state.

---

## 5. Suggested tables

```sql
CREATE TABLE daily_reward_state (
  user_id          BIGINT PRIMARY KEY,
  last_claim_date  DATE NULL,          -- Myanmar date
  streak_day       SMALLINT NOT NULL DEFAULT 0,
  updated_at       TIMESTAMP NOT NULL
);

CREATE TABLE daily_reward_claims (
  id               VARCHAR(32) PRIMARY KEY,
  user_id          BIGINT NOT NULL,
  claim_date       DATE NOT NULL,      -- Myanmar date
  day              SMALLINT NOT NULL,
  points           INT NOT NULL,
  badge            VARCHAR(32) NULL,
  idempotency_key  VARCHAR(80) NOT NULL,
  response_json    TEXT NOT NULL,      -- stored for idempotent replay
  created_at       TIMESTAMP NOT NULL,
  UNIQUE (user_id, claim_date),
  UNIQUE (idempotency_key)
);

CREATE TABLE user_frames (
  user_id BIGINT NOT NULL, frame VARCHAR(32) NOT NULL, earned_at TIMESTAMP NOT NULL,
  PRIMARY KEY (user_id, frame)
);

CREATE TABLE user_badges (
  user_id BIGINT NOT NULL, badge VARCHAR(32) NOT NULL, earned_at TIMESTAMP NOT NULL,
  PRIMARY KEY (user_id, badge)
);
```

---

## 6. Testing with the mock

Mock QA switches (URL flags, applied once on load):

| URL | Effect |
|---|---|
| `index.html?mock=fresh` | New player, nothing claimed |
| `index.html?mock=claimed` | Already claimed today |
| `index.html?mock=broken` | Last claim 3 days ago → "streak reset" message |
| `index.html?mock=streak6` | Today is the Day 7 milestone (badge) |
| `index.html?mock=streak13` | Today is the Day 14 milestone (profile frame) |
| `index.html?mock=error` | The next claim fails once with 503 (tests Retry) |
| `index.html?mockDays=1` | Pretend it's 1 day later (persists; `?mockDays=0` resets) |
| `index.html?guest=1` / `?guest=0` | Logged-out / logged-in view |

The pop-up shows once per Myanmar day per device. Clear `gz_dr_popup_seen` in localStorage to see it again.
