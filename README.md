# Gemezz clone (demo.gemezz.mobi)

Open `index.html` in a browser. All pages link to each other.

| Live page | Clone file |
|---|---|
| /web/home | index.html |
| /web/home/more_leaderboard | leaderboard.html |
| /web/games?category=… | games.html?category=… |
| /web/gamedetail?play=… | game-detail.html?id=… |
| /web/leaderboard?id=… (broken on live) | game-leaderboard.html?id=… |
| /web/competition | competition.html |
| /web/competitionwinner | competition-winner.html |
| /web/reward | reward.html |
| /web/reward/detail?id=… | reward-detail.html?id=… |
| /web/search | search.html |
| notification.html (404 on live) | notification.html |
| /web/login | login.html |
| /web/login/new_registeremail | register.html |
| /web/login/forgot_password | forgot-password.html |
| (new) profile | profile.html |

- `assets/css/style.css`: all styles (colour tokens at the top)
- `assets/js/data.js`: all content (games, rewards, leaderboard, winners). `ASSET_BASE` points at the live server for images; set it to `./` after copying the original `/assets` folder here.
- `assets/js/app.js`: shared header, bottom nav, modals and card components.
- `assets/js/i18n.js`: all UI text (English + Myanmar). Use `t('key')` / `data-i18n="key"`; never hard-code strings.
- `assets/js/config/`: business settings: daily reward table, randomizer weights.
- `assets/js/api/daily-reward.js`: daily reward API client + mock. Contract: `docs/daily-reward-api.md`.
- Play / Redeem open the "Login To Play" modal while `USER.loggedIn` is false.
- Demo/QA URL flags: `?guest=1|0`, `?mock=fresh|claimed|broken|streak6|error`, `?mockDays=N` (see the API doc).
- Serve over http for testing (e.g. `python3 -m http.server 8080`) and open http://localhost:8080/.
- What changed: `CHANGELOG.md`.
