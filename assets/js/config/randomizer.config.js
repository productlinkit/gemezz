/* =========================================================
   GAME RANDOMIZER: tuning
   A game's chance = base × (new) × (hot/trending) × (in active competition)
   ========================================================= */
const RANDOMIZER_CONFIG = {
  excludeRecent: 5,          // never pick the player's last N played games (stored on the device)
  weights: { base: 1, new: 2, hot: 2, event: 3 },
  shuffleMs: 1200,           // length of the shuffle animation (≤ 1500)
};
