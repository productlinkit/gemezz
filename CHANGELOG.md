# Changelog

## 2026-12-12: Lighthouse scores and new reward banners

Lighthouse (mobile) on Home, Games, Game detail, Competition, Leaderboard, Rewards, Profile and Sign in: Accessibility 100 everywhere, Performance 94 to 99 (Home was 73, Rewards 77 at one point).
- Images: every image now comes from this repo instead of demo.gemezz.mobi and gamejoy.mobi. The 104 game icons are 480 px WebP in `assets/images/games/` (8.8 MB down to 1.3 MB). Intro, login background, avatars, category icons, prize icons, winner flags and screenshots keep their original paths under `assets/upload/` and `assets/web_frontend/` as resized WebP (4.6 MB down to 0.8 MB); `A()` in `assets/js/data.js` swaps the extension. The animated MacBook prize GIF is an animated WebP.
- Google Fonts no longer blocks the first paint (stylesheet preloaded, then applied).
- SEO: every page has a meta description and a favicon (`assets/images/favicon.png`). `robots.txt` added.
- Accessibility: header points and avatar links include their visible text in the accessible name; landmarks for the auth header and the competition and reward tabs; an h1 on Games, Competition and Winner; card titles are h2 so heading levels don't skip; "Select package" is a real heading; the modal no longer fades in from transparent (the "Later" button failed contrast mid-fade); "See more" on Game detail names the leaderboard for screen readers.
- Rewards slideshow on Home: 10 new 16:9 banners (Smartphone, Game Console, 42-inch Smart TV, Handheld Game Console, Foldable Smartphone, Gaming Laptop, Premium Smartphone, Premium Laptop, Next-Gen Game Console, Flagship Smartphone), 1280×720 WebP in `assets/images/banners/reward-*.webp`. Each links to the closest existing reward; the TV opens the Rewards list. The reward data itself (names, point prices) is unchanged [TO CONFIRM].

## 2026-12-07: Profile: one Edit profile page (avatar, frames, badges, pinned games)

- Edit Profile and Customize are merged into one page, `edit-profile.html` (the separate `avatar.html` and `customize.html` are gone). Profile has a single "Edit profile" button. The page has a live preview, the username, and four tabs: Avatar, Frames, Badges, Games. Everything except the username saves on tap. Username is 3 to 16 letters, numbers or underscores (`CUSTOMIZE.username`).
- Select an avatar (`avatar.html`): 20 animal avatars (`assets/js/avatars.js`, inline SVG), library only, no photo upload. Shown on Profile and in the header.
- Customize (`customize.html`) is how your profile looks: frames and decorations, 3 badge slots, and up to 3 pinned favorite games. Frames and badges must be unlocked first (streak, winning a competition, Top 10); locked items show how to unlock them. What can be unlocked is in `assets/js/config/customize.config.js`.
- This replaces the old rule that badges and frames were view-only. Profile now shows the equipped frame, the 3 badge slots and the pinned games.
- Demo flags: `?unlock=all` unlocks every frame and badge, `?unlock=none` resets them.
- Frames are now the artwork supplied by design (gold crown, champion trophy, Top 10), in `assets/images/frames/`. Each is fitted to the avatar from the measured size of its hole (`CUSTOMIZE.frames`).
- Not built (backend): unlock checks for "win a competition" and "Top 10" (demo uses `USER.unlocked`), username uniqueness, saving to the server. Layout: page width 393 px, wider spacing.

## 2026-12-06 (night): U9 priority revisions (points 1, 3, 4)

From the MoM of 2 Dec 2026 and U9's "GeMeZZ Portal Requirements" (slides 5, 7, 8).
- Daily reward goes up every day: Day N pays N points (`basePoints: 1`, `dailyIncrease: 1`), and Day 7 / 14 / 30 pay 10 / 20 / 50 with the Week Warrior badge, the gold profile frame and the Monthly Legend badge. Values are still [TO CONFIRM].
- The gold coin icon is gone. Points and prices now use a gold ticket icon (`PT()` in `assets/js/app.js`): header balance, daily reward calendar, claim pop-up, rules table, leaderboard, winners podium (the old coin images are replaced too), rewards and profile.
- Badges and the frame are only shown on Profile. The header avatar no longer wears the frame, and nothing can be equipped or chosen.
- Copy: before claiming, the card says "Claim today's reward". The rules table says "Other days: +1 on Day 1, then +1 more each day". English singular forms are fixed ("1 day", "1 pt", "Skipping 1 game you just played") through a `.one` string in `t()`.
- Random Game is also at the top of the Games page (`Randomizer.button()` in `assets/js/randomizer.js`, shared with Home).
- Game names: "Squirrel Hop", "Chase Racing Car".
- Tournaments: entry fees are in tickets (`entryTickets`). A new live "Puzzle Daily Challenge" costs 1 ticket. Home shows up to 3 tournament cards (live first, then upcoming) in a swipeable row, each with its own countdown.
- Countdowns use Days : Hrs : Min : Sec on every page (shared `Countdown()` and `startCountdowns()`); the daily reward's inline timer leaves out Days while it is 0.
- Dates use translated month names in Myanmar ("ဒီဇင်ဘာ 6"), since browsers have none.
- Header logo: the new animated Gemezz GIF (gold shine sweeping across the letters), cropped and scaled to 168×62 for sharp display at 30 px high (27 KB). It plays for 5 s, then the still `logo-gemezz-header.png` (its last frame) takes over; reduced motion shows the still one from the start.
- Not built: tickets as a daily reward (waiting for Rizal), and taking a ticket when a player joins a paid tournament (backend).
- Checked at 375 px in English and Myanmar: no horizontal scroll, no console errors on Home, Games, Competition and Profile, axe-core WCAG 2.1 AA clean, 25/25 U9 checks.

## 2026-12-06 (evening): Card spacing and WCAG 2.1 AA

- Spacing: one gap between stacked cards (16 px, `--space-card`) and one above section titles (32 px, `--space-section`). The gap under the Random Game button allows for its raised edge, so every gap looks the same. Fixed the slideshow dots, which were picking up the intro screen's style.
- Rewards slideshow: new prize banners (PlayStation 5, Samsung Galaxy A71, ROG Strix G15, Apple Watch Series 8, DJI Mavic 3, Nintendo Switch Gen 2, TWS Sony, Xiaomi Pad 5, Wuling Air ev, iPad Pro), stored in `assets/images/banners/` as 960×450 WebP (23 to 30 KB each, 260 KB total, lazy-loaded after the first). Each banner opens its own reward page, and the alt text gives the banner's wording in the current language.
- Rewards page and reward detail: the new banners also replace the old images for Apple iPhone 14, iPad Pro, Wuling Air ev, Xiaomi Pad 5, Sony TWS, Nintendo Switch Gen 2, DJI Mavic, Apple Watch 8, ROG Strix G15, Samsung Galaxy A71 and Sony PS5 (`REWARD_BANNERS` in `assets/js/data.js`). The other rewards keep their original images.
- Slideshows: the pause button is hidden on screen and only appears when reached with the keyboard (Tab). Touching, hovering or focusing a slideshow still pauses it.
- Accessibility: all pages pass an axe-core WCAG 2.1 AA scan in English and Myanmar. Contrast fixes, slideshow pause buttons, motion that stops within 5 s, focus kept inside sheets, keyboard tab rows and visible form labels. Details and rules for new work are in `docs/accessibility.md`.

## 2026-12-06 (later): U9 checklist complete

Everything on U9's checklist is now in, and `docs/U9-checklist.md` maps each item to where it is and how to test it.
- Daily reward: Day 14 unlocks a gold profile frame, shown around the avatar in the header and on Profile and listed with badges. The streak reset and recovery rules are config settings (`graceDays: 0`, `recoveryEnabled: false`), and the home card shows them in one line under the calendar as well as in Rules.
- Random Game: the genre filter is back as one "All genres" select. The sheet says how many recently played games it is skipping, and the New / Trending labels are colour-coded.
- Competitions: every competition has an entry fee in Points (`entryFee`, 0 = Free), shown on the home hero and the Competition page.
- Tournament cards show "My rank #N" (gold pill) on the home hero and the Competition page, as in the slide 8 picture. Hidden for guests and players without a score. `myRank` comes from the backend; the demo value is 4.
- [TO CONFIRM] markers in the code: reward type, milestone values, frame design, reset/recovery rules, fee amount. The list with questions for U9 is in `docs/U9-checklist.md`.
- API contract: `frames`, `graceDays`, `recoveryEnabled` in status, `reward.frame` in the claim, and a `user_frames` table.

## 2026-12-06: Lobby motion, slideshows, rewards back on home

- Language switch: the header (and sign-in pages) now show both options, EN and မြန်မာ, with the current one highlighted. Before, the button showed the other language's name, and on phones only a globe icon, so it read the wrong way round. Profile now shows the current language. After switching, the page returns to the same scroll position.
- Rewards are back on the home page: the original animated prize banners (Wuling Air ev, iPhone 14, iPad Pro, MacBook Pro) in an auto-playing slideshow that links to the Rewards page.
- Trending now: a slideshow of landscape (16:9) cards with key art, rank number, name and a gold Play button. It opens on the middle card, so there are cards on both sides, and moves on its own every 3.5 s. The centre card is full size with a gold edge, and the neighbours shrink and dim. Touching it pauses auto-play.
- Motion: light sweep on the main gold buttons, countdown digits drop in as they change, today's daily reward tile pulses and its coin floats, the Random Game dice wobbles and its game icons roll to new games. Everything stops under reduced motion, and auto-play is off there too.
- Files: `assets/js/app.js` (`LangSwitch`, `TrendCard`, `Slider`), `assets/js/i18n.js`, `assets/css/style.css`, `index.html`, `profile.html`, `login.html`, `register.html`, `forgot-password.html`.

## 2026-12-05 (later): Style and copy pass

Removed visual defaults that made the UI look machine-generated, and kept the dark theme and gold Play buttons the brief asks for.
- Palette: deep Gemezz navy instead of tinted black, gold only on actions, brand blue for milestones and competitions, red only for Live. No purple-to-cyan gradients or glow washes.
- Type: Chakra Petch for headings, numbers and buttons; system font for body; Noto Sans Myanmar for Myanmar. Sentence case everywhere: no all-caps buttons, tags or unit labels.
- Surfaces: flat, with no gradient cards or soft drop shadows. Header, nav and pop-ups are solid (no backdrop blur, which is slow on low-end Android). Game tiles are images with text below, not boxed cards.
- Depth: a raised edge only on things you can press (gold buttons, play buttons, Random Game, the centre Games button).
- Motion: only in response to taps (press, open, claim coin burst, shuffle), plus the Live dot. (Ambient motion was added back on 2026-12-06 at the client's request.)
- The competition countdown is the one large element on the home page. Daily reward days are ticket-shaped.
- No middle-dot strings; the competition dates, entry and prize sit on separate lines.
- Logo: new Gemezz logo (gold G with star). The header uses the small animated GIF (`assets/images/logo-gemezz-header.gif`, 66×30, 5 KB) and falls back to the still PNG for people who turn on reduced motion. The sign-in pages and log-in pop-up use a still, cropped PNG (`logo-gemezz.png`, 10 KB). The original animated GIF (200 KB) is kept in `assets/images/logo-gemezz-animated.gif`.
- Random Game: moved directly under the competition card so it shows on the first screen. The button now has a slot-machine window (two real game icons around a gold dice). The genre filter is removed from the randomizer: it always picks from all games (still skipping recently played ones).
- Copy: no em or en dashes; date ranges read "1 Dec to 8 Dec" (translated).
- Files: `assets/css/style.css` (rewritten), `assets/js/app.js`, `assets/js/i18n.js`, `assets/js/daily-reward.js`, `assets/js/data.js`, `index.html`, all page heads (font link).

## 2026-12-05: U9 revamp: Daily Reward, Game Randomizer, new lobby UI

### Feature 1: Daily login reward
- A pop-up on the first visit of each Myanmar day, with one Claim button. Rewards go to the existing Points balance.
- Streak with milestone rewards on Day 1 / 3 / 7 / 14 / 30 (from U9's brief): Day 7 unlocks the "Week Warrior" badge and Day 30 unlocks "Monthly Legend". After Day 30 the cycle restarts.
- A home card shows a 7-day calendar (claimed ✓ / today highlighted / upcoming), a 1→30 milestone progress bar, and a live "next reward in" countdown.
- A Rules sheet covers: one claim a day, a missed day resets the streak to Day 1, the day resets at 00:00 Myanmar time (UTC+6:30), and the milestone table.
- States covered: logged out (log in to claim) · loading · not claimed · claimed today · streak broken · claim error with Retry.
- The claim goes through an API client with an idempotency key. It runs on a mock until the backend exists (see `docs/daily-reward-api.md`).
- A coin-burst animation flies to the header balance and counts it up.

### Feature 3: Game randomizer
- A Random Game button (dice) on the home page. One tap opens a sheet, shuffles (1.2 s, slowing down before it lands), and lands on a game card with Play and Shuffle again.
- The player's last 5 played games are left out (localStorage). In a small genre it falls back so it never comes up empty.
- Weighting: NEW ×2, HOT/trending ×2, in the active competition ×3 (`assets/js/config/randomizer.config.js`). The result card says why a game was picked.
- "Shuffle again" always lands on a different game.

### Feature 4: Visual revamp
- Dark, high-contrast theme with gold primary Play buttons on every page (one set of colour tokens in `style.css`).
- Home, from top to bottom: header (logo, language, Points, avatar) → competition hero with a LIVE badge and live countdown (or "starts in" for the next one) → daily reward card → Random Game → trending carousel (swipe) → game grid by category.
- One `GameCard` template for every game list, with NEW / HOT / EVENT ribbons (EVENT = in the active competition) and a 44 px gold play button.
- New bottom nav: Home · Competition · Games (raised centre button) · Leaderboard · Profile.
- Depth comes from CSS only: transforms, layered shadows, gradients, glow, press animations, the coin flip and the coin burst. Everything is switched off under `prefers-reduced-motion`.
- All tap targets are at least 44 px. Tested at 360 px with no horizontal scroll.

### Shared groundwork
- Added an i18n system (`assets/js/i18n.js`). The original site had none: strings were hard-coded in mixed Indonesian and English. Every UI string now goes through `t()` or `data-i18n`, with English and Myanmar (Unicode). The language switch is in the header and Profile.
- Noto Sans Myanmar is loaded from Google Fonts (downloaded only when Myanmar text is on screen), and Myanmar text gets a taller line height.
- Removed Lottie (~250 KB JS plus JSON per icon), all of Font Awesome, the animated-GIF logo and the full-screen loading GIF. Icons are inline SVG. Pinch-zoom works again. All of this cuts page weight on mobile data.
- A demo session (`USER` in `data.js`) is logged in by default. `?guest=1` switches to logged out, and the Sign-in form logs back in.

### Files
| File | Change |
|---|---|
| `assets/css/style.css` | Rewritten: dark theme, new components |
| `assets/js/app.js` | Rewritten shell: header, 5-tab nav, SVG icons, GameCard/TrendCard/ribbons, toast, coin burst, `playGame()` and recently-played tracking |
| `assets/js/data.js` | Demo session, NEW/HOT tags, live and upcoming competition with real times, `activeCompetition()`; numbers formatted as `1,250` |
| `assets/js/i18n.js` | **New**: translation system and EN/MY strings |
| `assets/js/config/daily-reward.config.js` | **New**: reward table (the business team edits this) |
| `assets/js/api/daily-reward.js` | **New**: API client and mock server |
| `assets/js/daily-reward.js` | **New**: card, pop-up, rules, states |
| `assets/js/config/randomizer.config.js` | **New**: weights and exclusion |
| `assets/js/randomizer.js` | **New**: randomizer sheet |
| `profile.html` | **New**: points, streak, win/lose, badges, links to Rewards / Results / How to play / Notifications / Language / Log out |
| `index.html` | New lobby layout |
| `games.html` | Now the centre "Games" tab: search, All + category chips, grid |
| `leaderboard.html` | Now a main tab (was a sub-page) |
| `competition.html` | Shows the live/upcoming competitions with countdown and Play |
| other pages | New theme, i18n, shared head; no feature changes |
| `docs/daily-reward-api.md` | **New**: backend contract |

### Unchanged on purpose
- The competition concept, leaderboard, winner and results pages, and the existing reward redemption pages are unchanged. Rewards now open from Profile, because the new nav has no Reward tab.
- No new currency, shop, spin wheel, treasure box, scratch card, missions, invites or seasonal events.
