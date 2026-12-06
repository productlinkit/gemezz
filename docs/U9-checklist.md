# U9 checklist

Status of each item on U9's list, where to see it, and what still needs a decision.
Tested at 360 px wide, in English and Myanmar, on 2026-12-06 (automated check, all items pass).

## 1. Daily reward

| U9 item | Status | Where / how to test |
|---|---|---|
| Claim on the first login of the day | Done | A pop-up opens on the first visit of each Myanmar day. `index.html?mock=fresh` |
| Streak counter, rewards increase step by step | Done | "N-day streak" on the home card. The reward goes up every day (Day N pays N points), and Day 7 / 14 / 30 pay 10 / 20 / 50. |
| Reward calendar on home | Done | 7-day strip plus a 1 to 30 milestone bar on the home card |
| Reset / recovery rules visible | Done | One line on the home card, plus the Rules sheet. The text follows the config (`graceDays`, `recoveryEnabled`). |
| Week Warrior badge (Day 7), frame (Day 14) | Done | `index.html?mock=streak6` gives the badge. `index.html?mock=streak13` gives the gold profile frame. Badges and frames are only shown on Profile; players can't equip or choose them (profile customization is ADDITIONAL). |
| No double claim (refresh or another browser, same day, must fail) | Done in the front end and the API contract; needs the backend | After a claim, a reload shows "You've claimed today's reward" with no button. A repeated claim request pays nothing (see note 1). Another browser or phone can only be blocked by the real server: the demo mock keeps its data in the browser (see note 3). |

## 3. Randomizer

| U9 item | Status | Where / how to test |
|---|---|---|
| Random game button, one tap | Done | The blue Random Game card on Home (under the tournament cards) and at the top of Games. One tap shuffles and lands on a game. |
| Refresh / shuffle again button | Done | "Shuffle again" always lands on a different game |
| Genre / category filter | Done | "All genres" select at the top of the sheet |
| Recently played games don't appear | Done | The last 5 played games are skipped, and the sheet says so ("Skipping 5 games you just played") |
| New / trending games highlighted | Done | They are picked more often (`assets/js/config/randomizer.config.js`) and carry New / Hot tags plus a "New game" / "Trending" label |

## 4. UI/UX

| U9 item | Status | Where |
|---|---|---|
| Tournament card + live countdown + entry fee | Done | Home shows up to 3 tournament cards (live, then upcoming) in a swipeable row, each with its own countdown. The Competition page uses the same Days : Hrs : Min : Sec countdown. The fee is in Gemezz tickets ("Entry fee: 1 ticket"), or "Free" when it is 0 (see note 2). |
| "My Rank #4" on tournament cards (from the slide 8 picture) | Done | Gold pill on the home hero and the Competition page. Hidden for guests and for players with no score yet. Demo value; the backend sends `myRank`. |
| Gold Play buttons on a dark theme | Done | Every page |
| Trending games carousel | Done | Auto-playing slideshow on home |
| Bottom bar with the Games hub in the centre | Done | All pages |

## Not allowed

No coins, gems, spin wheel, treasure box or scratch card anywhere. Daily rewards use the existing Points, entry fees use the existing tickets, and the gold coin icon is replaced by a ticket icon everywhere (header balance, daily reward, rules, leaderboard, winners, rewards). The check also searches every English and Myanmar string for these words.

## Open questions (not code)

- Slide 7 has a small "ADDITIONAL" label on the randomizer, while slide 4 lists it as PRIORITY. Confirm with Sumin. It is built either way.
- Slide 5 and slide 8 use coins. Coins are out of scope (MoM priority #5), so rewards and fees use the existing Points/tickets. Management decides.

## [TO CONFIRM]

Every item below is marked in the code with `[TO CONFIRM: ...]`.

| Marker | Current value | File | Question for U9 |
|---|---|---|---|
| reward type | Existing Points | `assets/js/config/daily-reward.config.js`, `assets/js/data.js`, `assets/js/app.js` | U9's brief says coins. We use the existing Points (no new currency). OK? |
| milestone values | Day N pays N (`basePoints: 1`, `dailyIncrease: 1`); Day 7: 10, Day 14: 20, Day 30: 50 | `assets/js/config/daily-reward.config.js` | What should each day pay? |
| ticket on some days | Not built | `assets/js/config/daily-reward.config.js` | Give a ticket on some days (e.g. Day 3) so the reward can be used to join competitions? Confirm with Rizal first. |
| frame design | Gold ring around the avatar | `assets/js/config/daily-reward.config.js` | What does the Day 14 frame look like? Is it permanent? |
| reset / recovery rules | `graceDays: 0` (missing one day resets to Day 1), `recoveryEnabled: false` | `assets/js/config/daily-reward.config.js` | How many missed days are allowed? Can a broken streak be restored, and how (no coins or gems)? |
| fee amount | `entryTickets`: Sport Week Cup 0, Puzzle Daily Challenge 1, Racing Rush 0 (demo) | `assets/js/data.js` | Which competitions charge an entry fee, and how many tickets? |

## Notes

1. Double claim. The claim request carries an idempotency key (`daily-{userId}-{date}`). If the same request is sent again, the server returns the first answer with `"replayed": true` and pays nothing, so a lost response can be retried safely. A claim with a different key on the same day gets `409 ALREADY_CLAIMED`. If U9 wants the repeat to return an error as well, that is a one-line change on the server.
2. Entry fee. `entryTickets` exists on every competition. With a value above 0 the card shows "Entry fee: N tickets". Taking the ticket when the player joins is backend work that U9 has not specified yet; Play does not deduct a ticket in this demo.
3. Another browser. The rule lives on the server: one claim per `user_id` per Myanmar date, enforced by a unique index (`docs/daily-reward-api.md`, section 3). The demo has no server, so its mock stores the claim in the browser, and a second browser would start fresh. That case can only be tested once the backend is connected (`useMock: false`).
