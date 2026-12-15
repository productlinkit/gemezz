/* =========================================================
   GEMEZZ: i18n
   t('key', { n: 3 })            → translated string with {placeholders}; 'key.one' is used when n is 1
   <span data-i18n="key">        → textContent set by applyI18n()
   <input data-i18n-ph="key">    → placeholder set by applyI18n()
   tl({ en, my })                → pick a backend-localised value
   Myanmar strings are Unicode (not Zawgyi). They are a draft: U9 must review them.
   ========================================================= */
const I18N = {
  en: {
    'lang.name': 'English', 'lang.switch': 'မြန်မာ',
    'nav.home': 'Home', 'nav.competition': 'Competition', 'nav.games': 'Games', 'nav.leaderboard': 'Leaderboard', 'nav.profile': 'Profile',
    'common.play': 'Play', 'common.seeMore': 'See more', 'common.seeAll': 'See all', 'common.points': 'Points', 'common.tickets': 'Tickets', 'common.pauseSlides': 'Pause slideshow', 'common.playSlides': 'Play slideshow', 'common.pts': '{n} pts', 'common.pts.one': '{n} pt',
    'common.close': 'Close', 'common.retry': 'Retry', 'common.back': 'Back', 'common.search': 'Search', 'common.loadMore': 'Load more',
    'common.notifications': 'Notifications', 'common.all': 'All', 'common.range': '{a} to {b}',
    'units.d': 'Days', 'units.h': 'Hrs', 'units.m': 'Min', 'units.s': 'Sec',
    'month.1': 'Jan', 'month.2': 'Feb', 'month.3': 'Mar', 'month.4': 'Apr', 'month.5': 'May', 'month.6': 'Jun', 'month.7': 'Jul', 'month.8': 'Aug', 'month.9': 'Sep', 'month.10': 'Oct', 'month.11': 'Nov', 'month.12': 'Dec',
    'tag.new': 'New', 'tag.hot': 'Hot', 'tag.event': 'Event',
    'cat.Top Chart': 'Top Chart', 'cat.Puzzle': 'Puzzle', 'cat.PVP': 'PVP', 'cat.Arcade': 'Arcade', 'cat.Racing': 'Racing',
    'cat.Sport': 'Sport', 'cat.Card': 'Card', 'cat.Shooting': 'Shooting', 'cat.Strategy': 'Strategy', 'cat.Platformer': 'Platformer',

    'home.live': 'Live', 'home.endsIn': 'Ends in', 'home.startsIn': 'Starts in', 'home.entry': 'Entry', 'home.prize': 'Prize',
    'home.schedule': 'Schedule & results', 'home.playNow': 'Play now', 'home.noComp': 'No live competition right now',
    'home.noCompSub': 'Check the schedule for the next one.', 'home.trending': 'Trending now', 'home.allGames': 'All games',
    'home.random': 'Random Game', 'home.randomSub': "Tap and we'll pick a game for you.", 'home.compGames': '{n} games in this competition',

    'dr.title': 'Daily Reward', 'dr.subtitle': 'Log in every day to grow your streak',
    'dr.day': 'Day {n}', 'dr.today': 'Today', 'dr.claim': 'Claim', 'dr.claimN': 'Claim {n} points', 'dr.claimN.one': 'Claim {n} point', 'dr.claimToday': "Claim today's reward", 'dr.claimed': 'Claimed',
    'dr.claiming': 'Claiming…', 'dr.success': '+{n} points added!', 'dr.success.one': '+{n} point added!', 'dr.badgeEarned': 'Badge unlocked: {badge}',
    'dr.streak': '{n}-day streak', 'dr.comeBack': 'Next reward in {time}', 'dr.claimedToday': "You've claimed today's reward",
    'dr.broken': 'You missed a day, so your streak restarted at Day 1.',
    'dr.error': "Couldn't claim right now. Check your connection and try again.",
    'dr.loginToClaim': 'Log in to claim', 'dr.loginHint': 'Log in to collect daily points and build your streak.',
    'dr.rules': 'Rules', 'dr.rulesTitle': 'Daily Reward rules', 'dr.later': 'Later', 'dr.great': 'Done',
    'dr.rule1': 'You can claim once per day. Rewards are added to your Points.',
    'dr.rule2': 'Your reward goes up every day you claim in a row. Day {list} pay extra.',
    'dr.otherDays': 'Other days', 'dr.otherDaysVal': '+{a} on Day 1, then +{s} more each day',
    'dr.rule3': 'Miss one day and your streak resets to Day 1.',
    'dr.rule4': 'A new day starts at 00:00 Myanmar time (UTC+6:30).',
    'dr.rule5': 'After Day {n} the cycle starts again at Day 1.',
    'dr.toMilestone': '{n} more days to the Day {day} reward', 'dr.toMilestone1': '1 more day to the Day {day} reward',
    'badge.week_warrior': 'Week Warrior', 'badge.monthly_legend': 'Monthly Legend', 'frame.gold_frame': 'Gold profile frame',
    'dr.frameEarned': 'Profile frame unlocked: {frame}', 'dr.rule3grace': 'You can miss up to {n} days in a row. Miss more and your streak resets to Day 1.',
    'dr.noRecovery': "A broken streak can't be restored.", 'comp.fee': 'Entry fee', 'comp.free': 'Free', 'comp.tickets': '{n} tickets', 'comp.tickets.one': '{n} ticket', 'comp.myRank': 'My rank #{n}', 'rw.banner.win': 'Special competition. Win the prize: {name}', 'rw.banner.exchange': 'Exchange your Gemezz points for {name}',

    'rnd.title': 'Random Game', 'rnd.shuffling': 'Shuffling…', 'rnd.again': 'Shuffle again', 'rnd.empty': 'No games in this genre yet.', 'rnd.genre': 'Genre', 'rnd.allGenres': 'All genres', 'rnd.skipping': 'Skipping {n} games you just played', 'rnd.skipping.one': 'Skipping {n} game you just played', 
    'rnd.why.new': 'New game', 'rnd.why.hot': 'Trending', 'rnd.why.event': 'In live competition',

    'comp.competition': 'Competition', 'comp.winner': 'Winner', 'comp.current': 'Current', 'comp.soon': 'Coming soon', 'comp.finish': 'Finished',
    'comp.notFound': 'Competition not found', 'comp.winnerNotFound': 'Winner not found', 'comp.date': 'Date: {d}',
    'comp.startDate': 'Start date', 'comp.endDate': 'End date',
    'period.Daily': 'Daily', 'period.Weekly': 'Weekly', 'period.Monthly': 'Monthly',

    'lb.rank': 'Rank {n}', 'lb.title': 'Top players', 'lb.game': 'Leaderboard', 'lb.subscribed': 'Subscribed', 'lb.notAvailable': 'Players not available', 'lb.point': '{n} pts', 'lb.point.one': '{n} pt',
    'gd.more': 'More games', 'gd.launching': 'Starting {name}…',
    'rw.title': 'Rewards', 'rw.balance': 'Balance', 'rw.gadget': 'Gadget', 'rw.special': 'Special prize', 'rw.redeem': 'Redeem',
    's.placeholder': 'Search games', 's.hint': 'Type a game name', 's.found': '{n} games found', 's.none': 'No games found',
    'notif.empty': 'No notifications yet',
    'login.modal': 'Log in to play games and join competitions.', 'login.toPlay': 'Log in to play',
    'intro.skip': 'Skip', 'intro.next': 'Next', 'intro.finish': 'Finish',

    'auth.tagline': 'You are one step away from your dream prize. Play and log in now!',
    'auth.signIn': 'Sign in', 'auth.signUp': 'Sign up', 'auth.login': 'Log in', 'auth.user': 'Phone number / Email', 'auth.password': 'Password',
    'auth.forgot': 'Forgot password?', 'auth.noAccount': "Don't have an account?", 'auth.haveAccount': 'Already have an account?',
    'auth.email': 'Your email (optional)', 'auth.emailHint': 'Use your personal email address (optional)', 'auth.phone': 'Your phone number*',
    'auth.phoneHint': 'Your phone number is used to send prizes. Please enter a valid number.', 'auth.retype': 'Retype password',
    'auth.package': 'Select package', 'auth.terms': 'I agree to the terms and conditions',
    'auth.pkgBasic': 'Basic plan', 'auth.pkgBusiness': 'Business plan', 'auth.pkgEnterprise': 'Enterprise plan',
    'auth.freeTrial': 'Free trial', 'auth.freeTrialSub': 'Free trial for 3 days', 'auth.daily': 'One-time purchase per day', 'auth.weekly': 'One-time purchase per week',
    'auth.forgotTitle': 'Forgot your password?', 'auth.forgotText': "Enter the phone number you used and we'll send you instructions to reset your password.",
    'auth.phoneOnly': 'Phone number', 'auth.send': 'Send', 'auth.backToSignIn': 'Back to sign in',

    'pf.guest': 'Guest', 'pf.streak': 'Current streak', 'pf.days': '{n} days', 'pf.days.one': '{n} day', 'pf.badges': 'Badges', 'pf.noBadges': 'Keep your daily streak going to earn badges.',
    'pf.win': 'Win', 'pf.lose': 'Lose', 'pf.rewards': 'Rewards', 'pf.results': 'Competition results', 'pf.howTo': 'How to play',
    'pf.language': 'Language', 'pf.logout': 'Log out',
    'pf.edit': 'Edit profile', 'pf.customize': 'Customize', 'pf.level': 'Level {n}', 'pf.rank': 'Game Explorer', 'pf.soon': 'Coming soon',
    'av.title': 'Select an avatar', 'av.sub': 'Choose your gaming identity', 'av.set': 'Set as profile picture', 'av.saved': 'Profile picture updated',
    'av.horse': 'Horse', 'av.sheep': 'Sheep', 'av.raccoon': 'Raccoon', 'av.fox': 'Fox', 'av.rabbit': 'Rabbit', 'av.cat': 'Cat', 'av.giraffe': 'Giraffe', 'av.penguin': 'Penguin',
    'av.bear': 'Bear', 'av.chicken': 'Chicken', 'av.dog': 'Dog', 'av.polar': 'Polar bear', 'av.lion': 'Lion', 'av.goat': 'Goat', 'av.cow': 'Cow', 'av.pig': 'Pig',
    'av.elephant': 'Elephant', 'av.deer': 'Deer', 'av.tiger': 'Tiger', 'av.gorilla': 'Gorilla',
    'ep.upload': 'Upload photo', 'ep.photo': 'Your photo', 'ep.photoErr': 'Choose a JPG, PNG or WebP image under 10 MB.', 'ep.photoSaved': 'Photo updated', 'ep.uploadHint': 'Your photo is cropped to a square. Photos are reviewed and may be removed if they break the rules.',
    'ep.title': 'Edit profile', 'ep.avatar': 'Profile picture', 'ep.change': 'Change avatar', 'ep.username': 'Username',
    'ep.hint': '3 to 16 letters, numbers or underscores. You can change it any time.', 'ep.save': 'Save', 'ep.saved': 'Profile saved',
    'ep.errLen': 'Use 3 to 16 characters.', 'ep.errChars': 'Only letters, numbers and underscores.', 'ep.taken': 'That username is not available.',
    'cz.title': 'Customize', 'cz.sub': 'Choose how your profile looks. Some items unlock as you play.',
    'cz.frames': 'Frames and decorations', 'cz.badges': 'Badge slots', 'cz.badgesSub': 'Pick up to {n} badges to show on your profile.',
    'cz.pins': 'Favorite games', 'cz.pinsCount': '{a} of {b} pinned', 'cz.noFrame': 'No frame',
    'cz.equipped': 'Equipped', 'cz.equip': 'Equip', 'cz.locked': 'Locked', 'cz.empty': 'Empty slot',
    'cz.full': 'All {n} slots are full. Remove one first.', 'cz.pinFull': 'You can pin up to {n} games.', 'cz.pinned': 'Pinned',
    'cz.tabAvatar': 'Avatar', 'cz.tabFrames': 'Frames', 'cz.tabBadges': 'Badges', 'cz.tabGames': 'Games', 'cz.pinsSub': 'Pin your favorites to show them on your profile.',
    'cz.saved': 'Saved', 'pf.pins': 'Favorite games', 'pf.noPins': 'Add your favorite games in Edit profile.', 'pf.slotAdd': 'Add a badge',
    'frame.champion_frame': 'Champion frame', 'frame.top10_frame': 'Top 10 frame', 'badge.champion': 'Champion', 'badge.top10': 'Top 10 player',
    'un.gold_frame': 'Reach a 14-day streak', 'un.champion_frame': 'Win a competition', 'un.top10_frame': 'Finish in the Top 10',
    'un.week_warrior': 'Reach a 7-day streak', 'un.monthly_legend': 'Reach a 30-day streak', 'un.champion': 'Win a competition', 'un.top10': 'Finish in the Top 10',
  },

  my: {
    'lang.name': 'မြန်မာ', 'lang.switch': 'EN',
    'nav.home': 'ပင်မ', 'nav.competition': 'ပြိုင်ပွဲ', 'nav.games': 'ဂိမ်းများ', 'nav.leaderboard': 'အဆင့်ဇယား', 'nav.profile': 'ပရိုဖိုင်',
    'common.play': 'ကစားမည်', 'common.seeMore': 'ထပ်ကြည့်ရန်', 'common.seeAll': 'အားလုံးကြည့်ရန်', 'common.points': 'ပွိုင့်', 'common.tickets': 'လက်မှတ်', 'common.pauseSlides': 'ဆလိုက်ရှိုး ခဏရပ်မည်', 'common.playSlides': 'ဆလိုက်ရှိုး ဆက်ပြမည်', 'common.pts': '{n} ပွိုင့်',
    'common.close': 'ပိတ်မည်', 'common.retry': 'ထပ်ကြိုးစားမည်', 'common.back': 'နောက်သို့', 'common.search': 'ရှာဖွေရန်', 'common.loadMore': 'ထပ်ပြရန်',
    'common.notifications': 'အသိပေးချက်များ', 'common.all': 'အားလုံး', 'common.range': '{a} မှ {b} အထိ',
    'units.d': 'ရက်', 'units.h': 'နာရီ', 'units.m': 'မိနစ်', 'units.s': 'စက္ကန့်',
    'month.1': 'ဇန်နဝါရီ', 'month.2': 'ဖေဖော်ဝါရီ', 'month.3': 'မတ်', 'month.4': 'ဧပြီ', 'month.5': 'မေ', 'month.6': 'ဇွန်', 'month.7': 'ဇူလိုင်', 'month.8': 'ဩဂုတ်', 'month.9': 'စက်တင်ဘာ', 'month.10': 'အောက်တိုဘာ', 'month.11': 'နိုဝင်ဘာ', 'month.12': 'ဒီဇင်ဘာ',
    'tag.new': 'အသစ်', 'tag.hot': 'ဟော့', 'tag.event': 'ပြိုင်ပွဲ',
    'cat.Top Chart': 'ထိပ်တန်း', 'cat.Puzzle': 'ပဟေဠိ', 'cat.PVP': 'PVP', 'cat.Arcade': 'အာကိတ်', 'cat.Racing': 'ကားပြိုင်',
    'cat.Sport': 'အားကစား', 'cat.Card': 'ဖဲ', 'cat.Shooting': 'ပစ်ခတ်', 'cat.Strategy': 'ဗျူဟာ', 'cat.Platformer': 'ခုန်ပေါက်',

    'home.live': 'တိုက်ရိုက်', 'home.endsIn': 'ပြီးဆုံးရန်', 'home.startsIn': 'စတင်ရန်', 'home.entry': 'ဝင်ရောက်ခွင့်', 'home.prize': 'ဆု',
    'home.schedule': 'အချိန်ဇယားနှင့် ရလဒ်', 'home.playNow': 'ယခုကစားမည်', 'home.noComp': 'ယခု တိုက်ရိုက်ပြိုင်ပွဲ မရှိပါ',
    'home.noCompSub': 'နောက်ပြိုင်ပွဲအတွက် အချိန်ဇယားကို ကြည့်ပါ။', 'home.trending': 'ယခု လူကြိုက်များ', 'home.allGames': 'ဂိမ်းအားလုံး',
    'home.random': 'ကျပန်းဂိမ်း', 'home.randomSub': 'နှိပ်လိုက်ပါ၊ ဂိမ်းတစ်ခု ရွေးပေးပါမည်။', 'home.compGames': 'ဤပြိုင်ပွဲတွင် ဂိမ်း {n} ခု',

    'dr.title': 'နေ့စဉ်ဆုလက်ဆောင်', 'dr.subtitle': 'နေ့တိုင်း ဝင်ရောက်ပြီး ဆက်တိုက်ရက်ကို တိုးမြှင့်ပါ',
    'dr.day': 'နေ့ {n}', 'dr.today': 'ယနေ့', 'dr.claim': 'ရယူမည်', 'dr.claimN': '{n} ပွိုင့် ရယူမည်', 'dr.claimed': 'ရယူပြီး',
    'dr.claiming': 'ရယူနေသည်…', 'dr.success': 'ပွိုင့် +{n} ထည့်ပြီးပါပြီ!', 'dr.badgeEarned': 'တံဆိပ်ရရှိပြီး: {badge}',
    'dr.streak': 'ဆက်တိုက် {n} ရက်', 'dr.comeBack': 'နောက်ဆုလက်ဆောင် {time} အကြာ', 'dr.claimedToday': 'ယနေ့ဆုလက်ဆောင်ကို ရယူပြီးပါပြီ',
    'dr.broken': 'တစ်ရက်လွတ်သွားသဖြင့် ဆက်တိုက်ရက် နေ့ 1 မှ ပြန်စပါသည်။',
    'dr.error': 'ယခု မရယူနိုင်ပါ။ အင်တာနက်ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။',
    'dr.loginToClaim': 'ရယူရန် ဝင်ရောက်ပါ', 'dr.loginHint': 'နေ့စဉ်ပွိုင့်ရယူပြီး ဆက်တိုက်ရက်တိုးရန် ဝင်ရောက်ပါ။',
    'dr.rules': 'စည်းမျဉ်း', 'dr.rulesTitle': 'နေ့စဉ်ဆုလက်ဆောင် စည်းမျဉ်းများ', 'dr.later': 'နောက်မှ', 'dr.great': 'ပြီးပါပြီ',
    'dr.rule1': 'တစ်နေ့လျှင် တစ်ကြိမ်သာ ရယူနိုင်ပါသည်။ ဆုများကို သင့်ပွိုင့်ထဲသို့ ထည့်ပေးပါမည်။',
    'dr.rule2': 'ရက်ဆက်တိုက် ရယူလေ ဆုတိုးလေ ဖြစ်ပါသည်။ နေ့ {list} တွင် ဆုပိုရပါမည်။',
    'dr.otherDays': 'အခြားနေ့များ', 'dr.otherDaysVal': 'နေ့ 1 တွင် +{a}၊ ထို့နောက် နေ့တိုင်း +{s} တိုး', 'dr.claimToday': 'ယနေ့ဆုကို ရယူပါ',
    'dr.rule3': 'တစ်ရက်လွတ်သွားပါက ဆက်တိုက်ရက် နေ့ 1 သို့ ပြန်သွားပါမည်။',
    'dr.rule4': 'နေ့သစ်သည် မြန်မာစံတော်ချိန် (UTC+6:30) ည 12:00 နာရီတွင် စတင်ပါသည်။',
    'dr.rule5': 'နေ့ {n} ပြီးနောက် နေ့ 1 မှ ပြန်စပါမည်။',
    'dr.toMilestone': 'နေ့ {day} ဆုအတွက် {n} ရက် လိုပါသေးသည်', 'dr.toMilestone1': 'နေ့ {day} ဆုအတွက် 1 ရက်သာ လိုပါတော့သည်',
    'badge.week_warrior': 'တစ်ပတ်တာ သူရဲကောင်း', 'badge.monthly_legend': 'လစဉ် ဒဏ္ဍာရီ', 'frame.gold_frame': 'ရွှေရောင် ပရိုဖိုင်ဘောင်',
    'dr.frameEarned': 'ပရိုဖိုင်ဘောင် ရရှိပြီး: {frame}', 'dr.rule3grace': 'ဆက်တိုက် {n} ရက်အထိ လွတ်နိုင်ပါသည်။ ထို့ထက်ပိုလွတ်ပါက နေ့ 1 သို့ ပြန်သွားပါမည်။',
    'dr.noRecovery': 'ပြတ်သွားသော ဆက်တိုက်ရက်ကို ပြန်ယူ၍ မရပါ။', 'comp.fee': 'ဝင်ကြေး', 'comp.free': 'အခမဲ့', 'comp.tickets': 'လက်မှတ် {n} စောင်', 'comp.myRank': 'ကျွန်ုပ်၏အဆင့် #{n}', 'rw.banner.win': 'အထူးပြိုင်ပွဲ။ ဆုရယူပါ: {name}', 'rw.banner.exchange': 'Gemezz ပွိုင့်ဖြင့် {name} လဲလှယ်ပါ',

    'rnd.title': 'ကျပန်းဂိမ်း', 'rnd.shuffling': 'ရွေးနေသည်…', 'rnd.again': 'ထပ်ရွေးမည်', 'rnd.empty': 'ဤအမျိုးအစားတွင် ဂိမ်းမရှိသေးပါ။', 'rnd.genre': 'အမျိုးအစား', 'rnd.allGenres': 'အမျိုးအစားအားလုံး', 'rnd.skipping': 'မကြာမီက ကစားခဲ့သော ဂိမ်း {n} ခုကို ကျော်ထားသည်', 
    'rnd.why.new': 'ဂိမ်းအသစ်', 'rnd.why.hot': 'လူကြိုက်များ', 'rnd.why.event': 'တိုက်ရိုက်ပြိုင်ပွဲတွင် ပါဝင်',

    'comp.competition': 'ပြိုင်ပွဲ', 'comp.winner': 'အနိုင်ရသူ', 'comp.current': 'လက်ရှိ', 'comp.soon': 'မကြာမီ', 'comp.finish': 'ပြီးဆုံး',
    'comp.notFound': 'ပြိုင်ပွဲ မတွေ့ပါ', 'comp.winnerNotFound': 'အနိုင်ရသူ မတွေ့ပါ', 'comp.date': 'ရက်စွဲ: {d}',
    'comp.startDate': 'စတင်ရက်', 'comp.endDate': 'ပြီးဆုံးရက်',
    'period.Daily': 'နေ့စဉ်', 'period.Weekly': 'အပတ်စဉ်', 'period.Monthly': 'လစဉ်',

    'lb.rank': 'အဆင့် {n}', 'lb.title': 'ထိပ်တန်းကစားသမားများ', 'lb.game': 'အဆင့်ဇယား', 'lb.subscribed': 'စာရင်းသွင်းထားသည်', 'lb.notAvailable': 'ကစားသမား မရှိသေးပါ', 'lb.point': '{n} ပွိုင့်',
    'gd.more': 'အခြားဂိမ်းများ', 'gd.launching': '{name} စတင်နေသည်…',
    'rw.title': 'ဆုလက်ဆောင်များ', 'rw.balance': 'ငွေဖြည့်', 'rw.gadget': 'ပစ္စည်း', 'rw.special': 'အထူးဆု', 'rw.redeem': 'လဲလှယ်မည်',
    's.placeholder': 'ဂိမ်းရှာရန်', 's.hint': 'ဂိမ်းအမည် ရိုက်ထည့်ပါ', 's.found': 'ဂိမ်း {n} ခု တွေ့ရှိသည်', 's.none': 'ဂိမ်း မတွေ့ပါ',
    'notif.empty': 'အသိပေးချက် မရှိသေးပါ',
    'login.modal': 'ဂိမ်းကစားရန်နှင့် ပြိုင်ပွဲဝင်ရန် ဝင်ရောက်ပါ။', 'login.toPlay': 'ကစားရန် ဝင်ရောက်ပါ',
    'intro.skip': 'ကျော်မည်', 'intro.next': 'နောက်တစ်ခု', 'intro.finish': 'ပြီးပါပြီ',

    'auth.tagline': 'သင့်အိပ်မက်ဆုကို ရရန် တစ်လှမ်းသာ လိုပါတော့သည်။ ယခုပဲ ဝင်ရောက်ကစားလိုက်ပါ!',
    'auth.signIn': 'ဝင်ရောက်မည်', 'auth.signUp': 'စာရင်းသွင်းမည်', 'auth.login': 'ဝင်ရောက်မည်', 'auth.user': 'ဖုန်းနံပါတ် / အီးမေးလ်', 'auth.password': 'စကားဝှက်',
    'auth.forgot': 'စကားဝှက် မေ့နေပါသလား?', 'auth.noAccount': 'အကောင့် မရှိသေးဘူးလား?', 'auth.haveAccount': 'အကောင့် ရှိပြီးသားလား?',
    'auth.email': 'သင့်အီးမေးလ် (မဖြစ်မနေ မဟုတ်)', 'auth.emailHint': 'ကိုယ်ပိုင်အီးမေးလ်ကို အသုံးပြုပါ (မဖြစ်မနေ မဟုတ်)', 'auth.phone': 'သင့်ဖုန်းနံပါတ်*',
    'auth.phoneHint': 'ဆုများပို့ရန် သင့်ဖုန်းနံပါတ်ကို အသုံးပြုပါမည်။ မှန်ကန်သော နံပါတ်ကို ထည့်ပါ။', 'auth.retype': 'စကားဝှက် ထပ်ရိုက်ပါ',
    'auth.package': 'ပက်ကေ့ချ် ရွေးပါ', 'auth.terms': 'စည်းကမ်းချက်များကို သဘောတူပါသည်',
    'auth.pkgBasic': 'အခြေခံ အစီအစဉ်', 'auth.pkgBusiness': 'လုပ်ငန်း အစီအစဉ်', 'auth.pkgEnterprise': 'လုပ်ငန်းကြီး အစီအစဉ်',
    'auth.freeTrial': 'အခမဲ့ စမ်းသုံး', 'auth.freeTrialSub': '၃ ရက် အခမဲ့ စမ်းသုံးနိုင်', 'auth.daily': 'တစ်ရက်လျှင် တစ်ကြိမ် ဝယ်ယူ', 'auth.weekly': 'တစ်ပတ်လျှင် တစ်ကြိမ် ဝယ်ယူ',
    'auth.forgotTitle': 'စကားဝှက် မေ့နေပါသလား?', 'auth.forgotText': 'အသုံးပြုခဲ့သော ဖုန်းနံပါတ်ကို ထည့်ပါ။ စကားဝှက်ပြန်သတ်မှတ်ရန် လမ်းညွှန်ချက် ပို့ပေးပါမည်။',
    'auth.phoneOnly': 'ဖုန်းနံပါတ်', 'auth.send': 'ပို့မည်', 'auth.backToSignIn': 'ဝင်ရောက်ရန် စာမျက်နှာသို့',

    'pf.guest': 'ဧည့်သည်', 'pf.streak': 'လက်ရှိ ဆက်တိုက်ရက်', 'pf.days': '{n} ရက်', 'pf.badges': 'တံဆိပ်များ', 'pf.noBadges': 'တံဆိပ်ရရန် နေ့စဉ် ဆက်တိုက် ရယူပါ။',
    'pf.win': 'နိုင်', 'pf.lose': 'ရှုံး', 'pf.rewards': 'ဆုလက်ဆောင်များ', 'pf.results': 'ပြိုင်ပွဲ ရလဒ်များ', 'pf.howTo': 'ကစားနည်း',
    'pf.language': 'ဘာသာစကား', 'pf.logout': 'ထွက်မည်',
    'pf.edit': 'ပရိုဖိုင်ပြင်မည်', 'pf.customize': 'စိတ်ကြိုက်ပြင်မည်', 'pf.level': 'အဆင့် {n}', 'pf.rank': 'ဂိမ်းရှာဖွေသူ', 'pf.soon': 'မကြာမီ လာမည်',
    'av.title': 'ကိုယ်စားပြုပုံ ရွေးပါ', 'av.sub': 'သင့်ဂိမ်းအမှတ်လက္ခဏာကို ရွေးပါ', 'av.set': 'ပရိုဖိုင်ပုံအဖြစ် သတ်မှတ်မည်', 'av.saved': 'ပရိုဖိုင်ပုံ ပြောင်းပြီးပါပြီ',
    'av.horse': 'မြင်း', 'av.sheep': 'သိုး', 'av.raccoon': 'ရက်ကွန်း', 'av.fox': 'မြေခွေး', 'av.rabbit': 'ယုန်', 'av.cat': 'ကြောင်', 'av.giraffe': 'သစ်ကုလားအုတ်', 'av.penguin': 'ပင်ဂွင်း',
    'av.bear': 'ဝက်ဝံ', 'av.chicken': 'ကြက်', 'av.dog': 'ခွေး', 'av.polar': 'ဝက်ဝံဖြူ', 'av.lion': 'ခြင်္သေ့', 'av.goat': 'ဆိတ်', 'av.cow': 'နွား', 'av.pig': 'ဝက်',
    'av.elephant': 'ဆင်', 'av.deer': 'သမင်', 'av.tiger': 'ကျား', 'av.gorilla': 'ဂေါ်ရီလာ',
    'ep.upload': 'ဓာတ်ပုံတင်မည်', 'ep.photo': 'သင့်ဓာတ်ပုံ', 'ep.photoErr': '10 MB အောက် JPG၊ PNG သို့မဟုတ် WebP ပုံ ရွေးပါ။', 'ep.photoSaved': 'ဓာတ်ပုံ ပြောင်းပြီးပါပြီ', 'ep.uploadHint': 'သင့်ဓာတ်ပုံကို လေးထောင့်ကျကျ ဖြတ်ပါမည်။ ဓာတ်ပုံများကို စစ်ဆေးမည်ဖြစ်ပြီး စည်းမျဉ်းချိုးဖောက်ပါက ဖယ်ရှားနိုင်ပါသည်။',
    'ep.title': 'ပရိုဖိုင်ပြင်မည်', 'ep.avatar': 'ပရိုဖိုင်ပုံ', 'ep.change': 'ပုံပြောင်းမည်', 'ep.username': 'အသုံးပြုသူအမည်',
    'ep.hint': 'စာလုံး၊ ဂဏန်း သို့မဟုတ် _ ၃ လုံးမှ ၁၆ လုံးအထိ။ အချိန်မရွေး ပြောင်းနိုင်ပါသည်။', 'ep.save': 'သိမ်းမည်', 'ep.saved': 'ပရိုဖိုင် သိမ်းပြီးပါပြီ',
    'ep.errLen': '၃ လုံးမှ ၁၆ လုံးအထိ သုံးပါ။', 'ep.errChars': 'စာလုံး၊ ဂဏန်းနှင့် _ သာ သုံးနိုင်ပါသည်။', 'ep.taken': 'ဤအမည်ကို မသုံးနိုင်ပါ။',
    'cz.title': 'စိတ်ကြိုက်ပြင်မည်', 'cz.sub': 'သင့်ပရိုဖိုင် ဘယ်လိုပုံစံ ရှိစေချင်သလဲ ရွေးပါ။ တချို့ကို ဂိမ်းကစားမှ ဖွင့်ရပါမည်။',
    'cz.frames': 'ဘောင်နှင့် အလှဆင်မှုများ', 'cz.badges': 'တံဆိပ်ထည့်ရန်နေရာ', 'cz.badgesSub': 'ပရိုဖိုင်တွင် ပြရန် တံဆိပ် {n} ခုအထိ ရွေးပါ။',
    'cz.pins': 'နှစ်သက်ရာဂိမ်းများ', 'cz.pinsCount': '{a} / {b} ပင်ထိုးပြီး', 'cz.noFrame': 'ဘောင်မရှိ',
    'cz.equipped': 'ဝတ်ဆင်ထားသည်', 'cz.equip': 'ဝတ်ဆင်မည်', 'cz.locked': 'ပိတ်ထားသည်', 'cz.empty': 'နေရာလွတ်',
    'cz.full': 'နေရာ {n} ခုလုံး ပြည့်နေပါသည်။ တစ်ခုအရင်ဖယ်ပါ။', 'cz.pinFull': 'ဂိမ်း {n} ခုအထိသာ ပင်ထိုးနိုင်ပါသည်။', 'cz.pinned': 'ပင်ထိုးထားသည်',
    'cz.tabAvatar': 'ပုံ', 'cz.tabFrames': 'ဘောင်များ', 'cz.tabBadges': 'တံဆိပ်များ', 'cz.tabGames': 'ဂိမ်းများ', 'cz.pinsSub': 'ပရိုဖိုင်တွင် ပြရန် နှစ်သက်ရာများကို ပင်ထိုးပါ။',
    'cz.saved': 'သိမ်းပြီး', 'pf.pins': 'နှစ်သက်ရာဂိမ်းများ', 'pf.noPins': 'ပရိုဖိုင်ပြင်ရာတွင် နှစ်သက်ရာဂိမ်းများကို ထည့်ပါ။', 'pf.slotAdd': 'တံဆိပ်ထည့်မည်',
    'frame.champion_frame': 'ချန်ပီယံဘောင်', 'frame.top10_frame': 'ထိပ်တန်း ၁၀ ဘောင်', 'badge.champion': 'ချန်ပီယံ', 'badge.top10': 'ထိပ်တန်း ၁၀ ကစားသမား',
    'un.gold_frame': 'ဆက်တိုက် ၁၄ ရက် ရောက်ပါ', 'un.champion_frame': 'ပြိုင်ပွဲတစ်ခု အနိုင်ရပါ', 'un.top10_frame': 'ထိပ်တန်း ၁၀ တွင် ပါဝင်ပါ',
    'un.week_warrior': 'ဆက်တိုက် ၇ ရက် ရောက်ပါ', 'un.monthly_legend': 'ဆက်တိုက် ၃၀ ရက် ရောက်ပါ', 'un.champion': 'ပြိုင်ပွဲတစ်ခု အနိုင်ရပါ', 'un.top10': 'ထိပ်တန်း ၁၀ တွင် ပါဝင်ပါ',
  },
};

const I18N_DEFAULT = 'en';
let LANG = (() => { try { return localStorage.getItem('gz_lang'); } catch (e) { return null; } })();
if (!I18N[LANG]) LANG = I18N_DEFAULT;
document.documentElement.lang = LANG;

function t(key, vars) {
  // English singular: a "<key>.one" string is used when n is 1 (Myanmar has no plural form, so it needs none)
  const one = vars && +vars.n === 1 ? (I18N[LANG] || {})[key + '.one'] : undefined;
  let s = one ?? (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
}
const tl = v => (v && typeof v === 'object') ? (v[LANG] ?? v.en) : v;

function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
}
function setLang(l) {
  try { localStorage.setItem('gz_lang', l); sessionStorage.setItem('gz_scroll', String(scrollY)); } catch (e) {}
  location.reload();   // pages render once; a reload keeps every component consistent
}
// After a language switch, put the reader back where they were
addEventListener('load', () => {
  try { const y = sessionStorage.getItem('gz_scroll'); if (y !== null) { sessionStorage.removeItem('gz_scroll'); scrollTo(0, +y); } } catch (e) {}
});
