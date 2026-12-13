/* =========================================================
   GEMEZZ: demo data captured from demo.gemezz.mobi (Dec 2026)
   Replace with API calls when wiring to the backend.
   ========================================================= */

// Images from demo.gemezz.mobi, mirrored locally under /assets with the same paths.
// PNG/JPG/GIF were re-encoded as resized (animated) WebP.
const ASSET_BASE = './';
const A = p => ASSET_BASE + p.replace(/^\//, '').replace(/\.(png|jpe?g|gif)$/, '.webp');
const IMG = p => A('assets/web_frontend/images/' + p);
// Game icons are mirrored locally as 480px WebP (originals were up to 400 KB each)
const GAME_ICON = f => 'assets/images/games/icon_' + f.replace(/\.\w+$/, '.webp');

// Demo session (prototype only; the real app gets this from the login session / API).
// ?guest=1 shows the logged-out experience, ?guest=0 logs the demo player back in.
const USER = (() => {
  const base = { id: 'demo-user-001', name: 'Aung Ko Ko', loggedIn: true, point: 1250, win: 12, lose: 7, level: 28, avatar: 'fox',
    // Demo: the player already owns all badges and two frames (Top 10 frame stays locked to show a locked item), so equipping can be tried right away.
    unlocked: ['week_warrior', 'monthly_legend', 'champion', 'top10', 'gold_frame', 'champion_frame'],
    frameEq: 'gold_frame', badgesEq: ['week_warrior', 'champion'], pins: [1, 2, 3] };
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('gz_demo_user')) || {}; } catch (e) {}
  const u = { ...base, ...saved }; u.avatar = u.avatar || base.avatar;
  const g = new URLSearchParams(location.search).get('guest');
  if (g !== null) u.loggedIn = g !== '1';
  return u;
})();
const saveUser = () => { try { localStorage.setItem('gz_demo_user', JSON.stringify(USER)); } catch (e) {} };
saveUser();

// Home Rewards slideshow. Name and ticket price are baked into the 1280x720 image in English,
// so the alt text repeats them. rewardId links to the closest item in REWARDS (null = rewards list).
const HOME_REWARDS = [
  ['smartphone', 'Smartphone', 25000, 11],
  ['game-console', 'Game Console', 20000, 17],
  ['smart-tv-42', '42-inch Smart TV', 10000, null],
  ['handheld-console', 'Handheld Game Console', 15000, 7],
  ['foldable-smartphone', 'Foldable Smartphone', 30000, 2],
  ['gaming-laptop', 'Gaming Laptop', 200000, 10],
  ['premium-smartphone', 'Premium Smartphone', 220000, 2],
  ['premium-laptop', 'Premium Laptop', 250000, 1],
  ['next-gen-console', 'Next-Gen Game Console', 150000, 17],
  ['flagship-smartphone', 'Flagship Smartphone', 175000, 2],
].map(([file, name, tickets, rewardId]) => ({ img: `assets/images/banners/reward-${file}.webp`, name, tickets, rewardId }));

// Demo: what each top player has equipped (the backend sends avatar, frameEq and badgesEq per player)
const LEADER_LOOKS = [
  { avatar: "lion", frame: "gold_frame" }, { avatar: "tiger", frame: "champion_frame" }, { avatar: "bear", frame: "top10_frame" },
  { avatar: "cat" }, { avatar: "fox", frame: "top10_frame" }, { avatar: "rabbit" }, { avatar: "penguin" }, { avatar: "dog", frame: "top10_frame" },
  { avatar: "horse" }, { avatar: "sheep" }, { avatar: "raccoon" }, { avatar: "giraffe" }, { avatar: "chicken" }, { avatar: "polar" },
  { avatar: "goat" }, { avatar: "cow" }, { avatar: "pig" }, { avatar: "elephant" }, { avatar: "deer" }, { avatar: "gorilla" },
];
const LEADERS = [
  ["Budi Santoso", 825], ["Dewi Indah Sari", 800], ["Aditya Pratama", 780], ["Siti Nurul Hidayah", 600], ["Rizki Wahyu Nugroho", 589],
  ["Anisa Putri Cahaya", 550], ["Fajar Ramadhan", 521], ["Maya Lestari", 498], ["Hendra Wijaya", 476], ["Putri Ayu Ningrum", 455],
  ["Agus Setiawan", 430], ["Nadia Kusuma", 412], ["Yoga Prasetyo", 390], ["Rina Marlina", 371], ["Dimas Anggara", 350],
  ["Lestari Wulandari", 332], ["Bayu Saputra", 310], ["Citra Dewanti", 295], ["Eko Purnomo", 274], ["Wulan Safitri", 250],
].map(([name, point], i) => ({ name, point, status: "Subscribed", img: IMG(`img_people_0${(i % 6) + 1}.png`), ...LEADER_LOOKS[i] }));

const CATEGORIES = [
  ['Top Chart','champ'], ['Puzzle','puzzle'], ['PVP','pvp'], ['Arcade','arcade'], ['Racing','racing'],
  ['Sport','sport'], ['Card','cards'], ['Shooting','shooting'], ['Strategy','strategy'], ['Platformer','platformer'],
].map(([name, ic]) => ({ name, icon: A(`assets/web_frontend/images_old/icon_cat_${ic}.png`) }));

// "name|iconfile" per category (icon_<file> in /assets/upload/games_image/)
const GAMES_RAW = {
  'Top Chart': 'Hoop Star HD|1731574795_1731574795.jpg;Kart Racing Pro|1731574928_1731574928.jpg;Thunder Cloud|1700044126_1608286687.jpg;Peckish Shark|1700044218_1608529721.jpg;Slicing Fruit|1700044044_1624972549.jpg;Paper Golf|1683106124_1683106124.png;Temple Dash Mania|1691484320_1683109430.jpg;Candy Blast|1686632076_1683109437.png;Super Jump|1686629021_1683109448.png;Super Cannon|1700044174_1604990873.jpg;Cars Boom|1700043876_1608284954.jpg',
  'Puzzle': 'Tetris|1691483718_1509523958.jpg;Plumber|1691483695_1509523372.jpg;Ludo board game|1691483650_1527135572.jpg;Dentist Doctor Teeth|1691482926_1526471465.jpg;COLOR BOX|1635404756_1580212226.jpg;Alien Jump|1635404639_1579858341.jpg;Color Maze|1635404781_1589373674.jpg;blockit|1687493710_1589371985.png;swipe Match Game|1635405437_1589374936.jpg;Gamjump|1686803452_1589374130.png;Dash Man|1635404866_1592292696.jpg;monstermatch|1606365516_1590144100.jpg',
  'PVP': 'Tic Tac Toe Multiplayer|1606371459_1606304447.jpg;Jun Ken Po Multiplayer|1608180094_1603769722.png;Ludo Star|1760004222_1760004222.png;Ludo World|1748839038_1748839038.png',
  'Arcade': 'Tower Mania|1691483670_1505724868.jpg;Colored Circle|1691484645_1494932411.jpg;Ninja Clan|1691482896_1509525119.jpg;Wood Worker|1691483487_1506335191.jpg;XLAB Colors|1526469238_1526469238.jpg;Fast Dot|1524575617_1524575617.gif;Pepper the Chicken|1526471371_1526471371.jpg;Rocket Space|1526470370_1526470370.jpg;Rolling Panda|1700018860_1526561984.jpg;Space Trip|1526560878_1526560878.png;Candy Candy|1695111750_1538727396.jpg;Gear Escape|1538722478_1538722478.png',
  'Racing': 'Traffic Car|1691483459_1526469630.jpg;Moto Fury|1691482090_1505731709.jpg;Chase Racing Car|1691482068_1576657192.jpg;Speedlust Driver|1691483399_1573732332.jpg;Driver Highway|1629087669_1580990651.jpg;Car Racing Challenge|1580392255_1580392255.png;Angry Sharks|1719161441_1719161441.png;Drifting Mania|1683106801_1683106801.png;Zombie Road|1746154215_1746154215.png;Drag Racing City|1744188084_1744188084.png;Street Driver|1746155076_1746155076.png;Moto Race City|1763351719_1763351719.png',
  'Sport': 'Tom Runner|1691483431_1590651371.jpg;Urban Soccer|1691483742_1547821676.jpg;Gravity soccer|1691482618_1603885615.jpg;Catch a Ball|1691483345_1601987033.jpg;Cricket Hero|1683105669_1683105669.png;pongbiz|1606139637_1606139637.png;Tennis Open 2022|1691484250_1683109029.jpg;Football Brawl|1691483892_1683108636.jpg;Hoop Star HD|1731574795_1731574795.jpg;Tiny Football Cup|1696837946_1696837946.png;Archery Master|1760001489_1760001489.png;MMA Super Fight|1759202041_1759202041.png;Dunk Jump|1691482945_1538655285.jpg;Basketball|1691483309_1592291476.jpg',
  'Card': 'Mahjong Master 2|1691482874_1505460158.jpg;Treasure Ninja|1691482129_1494994742.jpg;Freecell Solitaire|1691482560_1527071188.jpg;Lucky Vegas Roulette|1696836753_1696836753.png',
  'Shooting': 'Treze GUN|1691482153_1538650934.jpg;Pixel Shooter|1691481917_1524577673.jpg;Air Fight|1691482173_1573731732.jpg;TrezeB Bounce|1691481946_1547810580.jpg;Random Stop|1620394137_1617365987.png;switch color|1611756463_1611583376.png;Spaceship wars|1700044063_1632487506.jpg;Sky Knight|1629087697_1624619777.jpg;Laser Adventures|1696836418_1696836418.png;Demon Killer|1696834180_1696834180.png;Shoot Tuku|1702007023_1702007023.jpg;Road Madness|1696837592_1696837592.png',
  'Strategy': 'Cake Design|1691482407_1509522704.jpg;Battleship War|1691481967_1509522180.jpg;Intergalactic Wars|1700124134_1573730030.jpg;Plant Evolution|1527134968_1527134968.png;rocket control|1611240259_1605078160.png;Poly Ship|1592293656_1592293656.png;zombie smash|1610636083_1605085653.png;swipe the arrows|1610720472_1605084662.png;surf crazy|1608096049_1605178604.png;falling dots|1611813913_1605176618.png;flying robot|1606309840_1606309840.png;10 Seconds|1605792194_1605792194.png',
  'Platformer': 'Drip Drop|1505726548_1505726548.jpg;Jump With Justin|1691482835_1505459093.jpg;Squirrel Hop|1687494427_1589887871.png;Hop hop Kangaroo|1691483373_1548410539.jpg;Infinity Neon Blocks|1629894722_1608532586.jpg;Jago|1691483765_1608209210.jpg;Blue Ball|1622700860_1617084041.png;Fast Ball|1623306547_1617081844.png;Ring|1623673470_1617362568.png;Rocket Fast|1700043989_1617281253.jpg;Twin Balls|1635405560_1629810379.jpg;Exact Jump|1622191236_1617629846.png',
};

// Flatten into one game list with ids; a game keeps its first "real" category (Top Chart is a chart, not a genre)
const GAMES = [];
for (const [cat, raw] of Object.entries(GAMES_RAW)) {
  raw.split(';').forEach(item => {
    const [name, file] = item.split('|');
    let g = GAMES.find(x => x.name === name);
    if (!g) { g = { id: GAMES.length + 1, name, icon: GAME_ICON(file), cats: [], genre: null }; GAMES.push(g); }
    g.cats.push(cat);
    if (!g.genre && cat !== 'Top Chart') g.genre = cat;
  });
}
GAMES.forEach(g => { g.genre = g.genre || 'Arcade'; });
// Known genres for Top Chart games (from game detail pages)
const GENRE_FIX = { 'Kart Racing Pro':'Racing', 'Thunder Cloud':'Arcade', 'Peckish Shark':'Arcade', 'Slicing Fruit':'Arcade', 'Paper Golf':'Sport', 'Temple Dash Mania':'Platformer', 'Candy Blast':'Puzzle', 'Super Jump':'Platformer', 'Super Cannon':'Shooting', 'Cars Boom':'Racing' };
GAMES.forEach(g => { if (GENRE_FIX[g.name] && !g.cats.some(c => c !== 'Top Chart')) g.genre = GENRE_FIX[g.name]; });

// Screenshots captured for Hoop Star HD; other games fall back to their icon
const SHOTS = {
  'Hoop Star HD': ['capture2_1738564459_1731574795.jpg','banner_1738564459_1731574795.jpg','capture_1738564459_1731574795.jpg','capture2_1738564459_1731574795.jpg']
    .map(f => A('assets/upload/games_image/' + f)),
};

const gamesIn = cat => GAMES.filter(g => g.cats.includes(cat));
const gameById = id => GAMES.find(g => g.id === +id);

// Rewards with a new 960x450 banner in assets/images/banners/ (by reward id); the rest keep the original image.
const REWARD_BANNERS = {
  2: 'iphone-14-pro-max', 3: 'ipad-pro', 4: 'wuling-air-ev', 5: 'xiaomi-pad-5', 6: 'sony-tws', 7: 'nintendo-switch-2',
  8: 'dji-mavic-3', 9: 'apple-watch-8', 10: 'rog-strix-g15', 11: 'samsung-galaxy-a71', 17: 'playstation-5',
  // newer banners are JPEG (the value includes the extension)
  1: 'macbook-pro-2023.jpg', 13: 'data-1gb.jpg', 14: 'data-500mb.jpg', 15: 'data-100mb.jpg', 12: 'akg-y50.jpg', 22: 'emoney-100k.jpg',
  18: 'akg-y50.jpg', 19: 'apple-watch-4.jpg', 20: 'airtime-10.jpg',
  21: 'gopay-100k.jpg', 23: 'airtime-5.jpg', 24: 'airtime-2.jpg',
};

// Rewards: [name, price, image file in /assets/upload/prize_icon/, tab]
const REWARDS = [
  ['Macbook pro 2023',80000,'bd3dfeef2c7893f387a9cafeefb29513.gif','special'],
  ['Apple Iphone 14',60000,'4785182609399f3850a4679762eed4b8.gif','special'],
  ['Ipad Pro 2023',50000,'61ca02fa3fe642e7fd3d9df2f49de1e5.gif','special'],
  ['Wuling Air ev electric vehicle',400000,'5b201e83d7d7f0d144810ca1c5c0f417.gif','special'],
  ['Xiaomi Pad 5',15000,'92cc0eddeb90e3d934b5f7c8b7803fb1.jpg','gadget'],
  ['Sony TWS 2023',10000,'a4f4f0e4907d96f2032b6d045fb0f98f.jpg','gadget'],
  ['Nintendo Switch Gen 2',17000,'eb6ed7edb3770c4b70efa6de82dc22e8.jpg','gadget'],
  ['DJI Mavic 2022',22000,'275844286b82549d3f8d2bb62c89189a.jpg','gadget'],
  ['Apple Watch 8',10000,'50b121568fd9e03e2ee33344d97a568f.jpg','gadget'],
  ['Asus ROG Strix G15',27000,'3f9908dd23548c8413a54246e3f7b3ae.jpg','gadget'],
  ['Samsung Galaxy A71',100,'b4a93a10fa0fe337e33fd21663356ea4.jpg','gadget'],
  ['JBL Headset',10000,'6d33e1a892a68420fb2a2c34f2664e04.jpg','gadget'],
  ['Data Package 1 GB',1000,'6d2d0e0cc6b039609cc48bf1e1ac290c.jpg','balance'],
  ['Data Package 500 MB',500,'5c5871ffa829de8ebdcbe1c9f761e8a7.jpg','balance'],
  ['Data Package 100 MB',100,'d68cff8ec6868f3bf34be089c8e1ce8f.jpg','balance'],
  ['DANA Rp. 100.000',1000,'ce6869242376d79f60186073d72b9199.jpg','balance'],
  ['Sony PS5',25000,'24e2dbc1903c40f2af9a1d9781fd3937.jpg','gadget'],
  ['Bluetooth Headphone AKG',9500,'f117f910352a62667f8d409a21f8ed16.jpg','gadget'],
  ['Apple Watch 4',10000,'816d241213f8d61b1b1ae19e76ff2d7d.jpg','gadget'],
  ['Airtime $10',100,'9b1df1d33f63d5afacd1590f38399497.png','balance'],
  ['Go-Pay Rp.100.000',1000,'62b31d62880bb7742b5cbbe9936d43db.jpg','balance'],
  ['OVO Rp. 100.000',1000,'a6708df8deaf26e5b91d485c62963c3e.jpg','balance'],
  ['Airtime $5',50,'77a190a43522c8665209101dfe4e95f7.png','balance'],
  ['Airtime $2',25,'bb54ae74a0fc9797d42efd9fe852b3c8.png','balance'],
].map(([name, price, file, tab], i) => ({ id: i + 1, name, price, tab,
  img: REWARD_BANNERS[i + 1] ? `assets/images/banners/${REWARD_BANNERS[i + 1]}${REWARD_BANNERS[i + 1].includes('.') ? '' : '.webp'}` : A('assets/upload/prize_icon/' + file) }));

// Competition winners (Winner tab)
const WINNERS = [
  { game: 'Castle Defense', img: IMG('img-game-01.png'), date: '02 -10-2023', period: 'Daily' },
  { game: 'Jump With Justin', img: IMG('img-game-02.png'), date: '02 -10-2023', period: 'Daily' },
].map(w => ({ ...w, podium: [['ERVAN SADI',35,1],['AMALIA PUTRI',20,2],['ALBERT RIVALDO',15,3]] }));

// Ribbons on game cards. EVENT is not listed here: it is derived from the active competition.
const GAME_TAGS = {
  new: ['Ludo Star', 'Ludo World', 'Kart Racing Pro', 'Zombie Road', 'Drag Racing City', 'Hoop Star HD', 'MMA Super Fight'],
  hot: ['Hoop Star HD', 'Temple Dash Mania', 'Candy Blast', 'Slicing Fruit', 'Moto Fury', 'Tetris', 'Ludo Star', 'Urban Soccer', 'Kart Racing Pro'],
};
GAMES.forEach(g => {
  g.isNew = GAME_TAGS.new.includes(g.name);
  g.isHot = GAME_TAGS.hot.includes(g.name);
  g.art = (SHOTS[g.name] && SHOTS[g.name][1]) || g.icon;   // key art when we have it
});
const gamesByName = names => names.map(n => GAMES.find(g => g.name === n)).filter(Boolean);

// Competitions. Times are absolute (ms); the demo ones are generated relative to "now" so the countdown is always live.
// Titles / entry / prize come from the backend already localised; here they are { en, my } objects.
const DAY_MS = 864e5;
const MMT_MS = 390 * 6e4;                                       // Myanmar time = UTC+6:30
const mmtMidnight = (addDays = 0) => Math.floor((Date.now() + MMT_MS) / DAY_MS + addDays) * DAY_MS - MMT_MS;
const COMPETITIONS = {
  current: [{
    id: 101, period: 'Weekly',
    title: { en: 'Sport Week Cup', my: 'အားကစား ရက်သတ္တပတ် ဖလား' },
    entry: { en: 'Free for subscribers, unlimited plays', my: 'စာရင်းသွင်းသူများ အခမဲ့၊ အကန့်အသတ်မရှိ ကစားနိုင်' },
    prize: { en: 'Top 3 share 10,000 points', my: 'ထိပ်တန်း ၃ ဦး ပွိုင့် 10,000 ခွဲဝေ' },
    entryTickets: 0,   // Gemezz tickets to join; 0 = free. [TO CONFIRM: fee amount]
    myRank: 4,     // the logged-in player's position; null if they haven't played yet. Demo value, comes from the backend.
    gameIds: gamesByName(['Hoop Star HD', 'Urban Soccer', 'Tennis Open 2022', 'Basketball']).map(g => g.id),
    img: SHOTS['Hoop Star HD'][1], game: 'Hoop Star HD',
    startsAt: mmtMidnight(-4), endsAt: mmtMidnight(3),
  }, {
    id: 103, period: 'Daily',
    title: { en: 'Puzzle Daily Challenge', my: 'ပဟေဠိ နေ့စဉ် စိန်ခေါ်ပွဲ' },
    entry: { en: '1 ticket per entry', my: 'တစ်ကြိမ်ဝင်လျှင် လက်မှတ် 1 စောင်' },
    prize: { en: 'Top 3 share 2,000 points', my: 'ထိပ်တန်း ၃ ဦး ပွိုင့် 2,000 ခွဲဝေ' },
    entryTickets: 1,   // demo of a ticket-paid tournament. [TO CONFIRM: fee amount]
    myRank: 12,
    gameIds: gamesByName(['Tetris', 'Color Maze', 'blockit']).map(g => g.id),
    img: gamesByName(['Tetris'])[0].icon, game: 'Tetris',
    startsAt: mmtMidnight(0), endsAt: mmtMidnight(1),
  }],
  soon: [{
    id: 102, period: 'Daily',
    title: { en: 'Racing Rush', my: 'ပြိုင်ကား အပြေးပြိုင်ပွဲ' },
    entry: { en: 'Free for subscribers', my: 'စာရင်းသွင်းသူများ အခမဲ့' },
    prize: { en: 'Top 3 share 3,000 points', my: 'ထိပ်တန်း ၃ ဦး ပွိုင့် 3,000 ခွဲဝေ' },
    entryTickets: 0,   // [TO CONFIRM: fee amount]
    myRank: null,
    gameIds: gamesByName(['Kart Racing Pro', 'Moto Fury']).map(g => g.id),
    img: gamesByName(['Kart Racing Pro'])[0].icon, game: 'Kart Racing Pro',
    startsAt: mmtMidnight(3), endsAt: mmtMidnight(4),
  }],
  finish: [],
};
const activeCompetition = () => COMPETITIONS.current.find(c => c.startsAt <= Date.now() && Date.now() < c.endsAt) || null;
const inActiveCompetition = g => { const c = activeCompetition(); return !!c && c.gameIds.includes(g.id); };

const fmt = n => n.toLocaleString('en-US');
