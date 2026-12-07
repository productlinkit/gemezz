/* =========================================================
   PROFILE: Edit Profile vs Customize
   Edit Profile = who you are (username, avatar). Free, change any time.
   Customize    = how your profile looks (frame, badge slots, pinned games).
                  Frames and badges must be unlocked first.
   Change what can be unlocked here; names are in i18n ("frame.<id>", "badge.<id>", "un.<id>").
   ========================================================= */
const CUSTOMIZE = {
  maxBadges: 3,   // badge slots on the profile
  maxPins: 3,     // pinned favorite games
  username: { min: 3, max: 16, reserved: ['admin', 'gemezz', 'support'] },   // [TO CONFIRM: username rules, uniqueness is checked by the backend]
  // icon = decoration shown on top of the avatar (frames) or inside the badge
  frames: [
    { id: 'gold_frame',     icon: 'crown',  ring: 'gold', img: 'assets/images/frames/gold_frame.png',     w: 480, cx: 241.5, cy: 268, d: 347 },   // Day 14 of the daily streak
    { id: 'champion_frame', icon: 'trophy', ring: 'hot',  img: 'assets/images/frames/champion_frame.png', w: 480, cx: 239.5, cy: 272, d: 361 },    // win a competition
    { id: 'top10_frame',    icon: 'podium', ring: 'blue', img: 'assets/images/frames/top10_frame.png',    w: 480, cx: 239,   cy: 244, d: 350 },   // finish in the Top 10
  ],
  badges: [
    { id: 'week_warrior',   icon: 'flame',  ring: 'hot' },                  // Day 7 of the daily streak
    { id: 'monthly_legend', icon: 'medal',  ring: 'gold' },                  // Day 30 of the daily streak
    { id: 'champion',       icon: 'trophy', ring: 'blue' },               // win a competition
    { id: 'top10',          icon: 'podium', ring: 'ok' },               // finish in the Top 10
  ],
};

// Demo flags: ?unlock=all gives every frame and badge, ?unlock=none takes the demo unlocks away again.
(() => {
  const u = new URLSearchParams(location.search).get('unlock');
  if (u === 'all') USER.unlocked = [...CUSTOMIZE.frames, ...CUSTOMIZE.badges].map(x => x.id);
  if (u === 'none') { USER.unlocked = []; USER.frameEq = null; USER.badgesEq = []; }
  if (u) saveUser();
})();

// What the player owns: streak rewards come from the daily reward status, the rest from the backend (USER.unlocked in the demo).
async function ownedCosmetics() {
  let s = {};
  try { s = await DailyRewardAPI.status(); } catch (e) {}
  return new Set([...(s.badges || []), ...(s.frames || []), ...(USER.unlocked || [])]);
}

const userHandle = () => '@' + (USER.username || USER.name.toLowerCase().replace(/[^a-z0-9]/g, ''));
const avatarInner = id => (id && window.Avatar && Avatar(id)) || (USER.avatar && window.Avatar && Avatar(USER.avatar)) || esc(USER.name.split(" ").map(w => w[0]).slice(0, 2).join(""));

// The round profile picture with its frame (if one is equipped and still owned)
function AvatarFrame(frameId, cls = "", avatarId = null) {
  const f = CUSTOMIZE.frames.find(x => x.id === frameId);
  // The picture is a little larger than the frame's hole (x1.04) so the ring covers its edge; the frame image is placed from the hole's measured centre and diameter.
  let img = '';
  if (f) { const k = 100 / (f.d * 1.04); img = `<img class="frame-img" src="${f.img}" alt="" style="width:${(f.w * k).toFixed(1)}%;left:${(50 - f.cx * k).toFixed(1)}%;top:${(50 - f.cy * k).toFixed(1)}%">`; }
  return `<div class="pf-av ${cls}${f ? ' framed' : ''}"><span class="pf-av-circle">${avatarInner(avatarId)}</span>${img}</div>`;
}

// A badge as a round medallion (locked = padlock, greyed out)
const Medal = (id, locked = false) => {
  const b = CUSTOMIZE.badges.find(x => x.id === id);
  return `<span class="medal${locked ? " off" : ""}"><img src="assets/images/badges/${b.id}.png" alt="" width="192" height="192" loading="lazy">${locked ? `<i class="medal-lock">${ICON("lock")}</i>` : ""}</span>`;
};
