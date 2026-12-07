/* Avatar library: 20 animal heads on coloured circles (inline SVG, no image files).
   Players can only pick from this list; there is no photo upload.
   Names for screen readers are in i18n.js as 'av.<id>'. */
(function () {
  const INK = '#1d2140';
  const eyes = (y = 50, dx = 14, r = 4.5) =>
    [50 - dx, 50 + dx].map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + 1.5}" cy="${y - 1.6}" r="1.5" fill="#fff"/>`).join('');
  const nose = (y = 62, c = INK, w = 5) => `<ellipse cx="50" cy="${y}" rx="${w}" ry="${w * .72}" fill="${c}"/>`;
  const mouth = (y = 68) => `<path d="M43 ${y}q7 6 14 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`;
  const whisk = (y = 66) => `<g stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".55"><path d="M30 ${y}h-12M31 ${y + 5}l-11 4M70 ${y}h12M69 ${y + 5}l11 4"/></g>`;
  const ear = (cx, cy, rx, ry, c, inner) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>` + (inner ? `<ellipse cx="${cx}" cy="${cy + 1}" rx="${rx * .55}" ry="${ry * .62}" fill="${inner}"/>` : '');
  const tri = (pts, c) => `<polygon points="${pts}" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`;

  const L = {
    horse: ['#f6a04d', () =>
      tri('30,38 36,10 48,32', '#8a4f26') + tri('70,38 64,10 52,32', '#8a4f26') +
      `<path d="M44 14h12l2 22H42z" fill="#3b2412"/><ellipse cx="50" cy="56" rx="21" ry="30" fill="#b06f3f"/>` +
      `<ellipse cx="50" cy="76" rx="15" ry="11" fill="#e0b184"/><circle cx="44" cy="76" r="2.4" fill="${INK}"/><circle cx="56" cy="76" r="2.4" fill="${INK}"/>` + eyes(52, 13)],
    sheep: ['#8ad1f0', () =>
      ear(24, 50, 9, 6, '#4a4a58') + ear(76, 50, 9, 6, '#4a4a58') +
      [[30, 30], [50, 24], [70, 30], [24, 46], [76, 46], [38, 22], [62, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff"/>`).join('') +
      `<ellipse cx="50" cy="58" rx="19" ry="24" fill="#4a4a58"/>` + eyes(54, 9, 4) + nose(66, '#ff9db5', 4) + mouth(71)],
    raccoon: ['#b9a6f0', () =>
      ear(26, 28, 11, 11, '#7d8190', '#d8dae2') + ear(74, 28, 11, 11, '#7d8190', '#d8dae2') +
      `<ellipse cx="50" cy="56" rx="31" ry="28" fill="#8d92a1"/><ellipse cx="50" cy="66" rx="17" ry="14" fill="#f2f3f7"/>` +
      `<path d="M20 48q30-16 60 0 0 14-14 12-8-4-16 0-8-4-16 0-14 2-14-12z" fill="#2c2f3d"/>` +
      `<circle cx="37" cy="51" r="4" fill="#fff"/><circle cx="63" cy="51" r="4" fill="#fff"/><circle cx="38" cy="51" r="2" fill="${INK}"/><circle cx="62" cy="51" r="2" fill="${INK}"/>` + nose(63, INK, 4.5)],
    fox: ['#ffd166', () =>
      tri('22,44 26,12 46,30', '#e8641b') + tri('78,44 74,12 54,30', '#e8641b') +
      `<path d="M16 42q34-14 68 0-6 36-34 44-28-8-34-44z" fill="#f2792a"/><path d="M16 50q16 6 34 36-26-8-34-36zM84 50q-16 6-34 36 26-8 34-36z" fill="#fff4e6"/>` + eyes(50, 15, 4) + nose(78, INK, 4.2)],
    rabbit: ['#ff9ec4', () =>
      ear(36, 22, 8, 22, '#fff', '#ffb6d0') + ear(64, 22, 8, 22, '#fff', '#ffb6d0') +
      `<ellipse cx="50" cy="62" rx="27" ry="26" fill="#fff"/>` + `<circle cx="34" cy="68" r="6" fill="#ffc7da" opacity=".8"/><circle cx="66" cy="68" r="6" fill="#ffc7da" opacity=".8"/>` +
      eyes(58, 12) + nose(66, '#ff7fa8', 3.6) + mouth(70)],
    cat: ['#9be28b', () =>
      tri('24,46 28,16 46,32', '#f0963a') + tri('76,46 72,16 54,32', '#f0963a') +
      `<ellipse cx="50" cy="58" rx="29" ry="26" fill="#f6a94e"/><path d="M50 32v10M40 34l2 8M60 34l-2 8" stroke="#c9701c" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="50" cy="68" rx="13" ry="9" fill="#fff0dc"/>` + eyes(54, 14, 4.5) + nose(63, '#ff8a9c', 3.6) + mouth(67) + whisk(66)],
    giraffe: ['#ffe08a', () =>
      `<rect x="45" y="6" width="4" height="14" rx="2" fill="#8a5a24"/><circle cx="47" cy="7" r="4" fill="#8a5a24"/><rect x="53" y="6" width="4" height="14" rx="2" fill="#8a5a24"/><circle cx="55" cy="7" r="4" fill="#8a5a24"/>` +
      ear(20, 38, 12, 6, '#e8b04a', '#b3702c') + ear(80, 38, 12, 6, '#e8b04a', '#b3702c') +
      `<ellipse cx="50" cy="54" rx="24" ry="28" fill="#f2c25c"/>` +
      `<circle cx="38" cy="36" r="5" fill="#b3702c"/><circle cx="62" cy="40" r="4" fill="#b3702c"/><circle cx="52" cy="30" r="3" fill="#b3702c"/>` +
      `<ellipse cx="50" cy="74" rx="16" ry="11" fill="#fff0c8"/><circle cx="44" cy="74" r="2.2" fill="${INK}"/><circle cx="56" cy="74" r="2.2" fill="${INK}"/>` + eyes(52, 13)],
    penguin: ['#7fd6ff', () =>
      `<ellipse cx="50" cy="56" rx="32" ry="32" fill="#2a3150"/><path d="M50 40c-9-10-26-4-26 12 0 14 12 26 26 26s26-12 26-26c0-16-17-22-26-12z" fill="#fff"/>` +
      eyes(52, 12, 4) + `<path d="M42 62q8-6 16 0l-8 10z" fill="#ff9a2e"/>`],
    bear: ['#6ec6a1', () =>
      ear(24, 26, 12, 12, '#8a5a3a', '#c99a74') + ear(76, 26, 12, 12, '#8a5a3a', '#c99a74') +
      `<circle cx="50" cy="55" r="32" fill="#a0693f"/><ellipse cx="50" cy="66" rx="15" ry="12" fill="#e2bd94"/>` + eyes(48, 14) + nose(62, INK, 5) + mouth(68)],
    chicken: ['#ffb3a7', () =>
      `<circle cx="42" cy="18" r="8" fill="#e63946"/><circle cx="52" cy="14" r="9" fill="#e63946"/><circle cx="62" cy="19" r="7" fill="#e63946"/>` +
      `<circle cx="50" cy="56" r="31" fill="#fff"/><path d="M45 60h10l-5 10z" fill="#ff9a2e"/><path d="M44 58l6-4 6 4-6 6z" fill="#ffb347"/>` +
      `<path d="M47 72q3 12 6 0z" fill="#e63946"/>` + eyes(46, 14, 4.2) + `<circle cx="30" cy="58" r="5" fill="#ffc1b6" opacity=".8"/><circle cx="70" cy="58" r="5" fill="#ffc1b6" opacity=".8"/>`],
    dog: ['#ffc78a', () =>
      ear(20, 48, 11, 22, '#7a4a2a') + ear(80, 48, 11, 22, '#7a4a2a') +
      `<ellipse cx="50" cy="54" rx="28" ry="30" fill="#e0a56a"/><ellipse cx="50" cy="68" rx="16" ry="13" fill="#fbe7cc"/>` +
      `<path d="M50 24q10 14 0 28-10-14 0-28z" fill="#fbe7cc" opacity=".8"/>` + eyes(50, 13) + nose(63, INK, 5.5) + mouth(70)],
    polar: ['#8fb8ff', () =>
      ear(24, 26, 11, 11, '#fff', '#d6e6ff') + ear(76, 26, 11, 11, '#fff', '#d6e6ff') +
      `<circle cx="50" cy="55" r="32" fill="#fff"/><ellipse cx="50" cy="66" rx="14" ry="11" fill="#eaf2ff"/>` + eyes(48, 14) + nose(62, INK, 5) + mouth(68)],
    lion: ['#ffb347', () =>
      `<circle cx="50" cy="52" r="42" fill="#b8661b"/>` + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<circle cx="${50 + 38 * Math.cos(a * Math.PI / 180)}" cy="${52 + 38 * Math.sin(a * Math.PI / 180)}" r="9" fill="#a05514"/>`).join('') +
      ear(30, 28, 8, 8, '#f2b04e', '#c98a3a') + ear(70, 28, 8, 8, '#f2b04e', '#c98a3a') +
      `<circle cx="50" cy="54" r="25" fill="#f4b95a"/><ellipse cx="50" cy="66" rx="13" ry="10" fill="#fff0d0"/>` + eyes(50, 12, 4) + nose(61, '#7a3a10', 4.6) + mouth(67)],
    goat: ['#a3e0b0', () =>
      `<path d="M30 30q-8-14 2-22 0 10 8 16zM70 30q8-14-2-22 0 10-8 16z" fill="#8a7a62" stroke="#8a7a62" stroke-width="3"/>` +
      ear(18, 42, 12, 6, '#d9cdb8', '#f0b6b6') + ear(82, 42, 12, 6, '#d9cdb8', '#f0b6b6') +
      `<ellipse cx="50" cy="52" rx="22" ry="27" fill="#ece3d2"/><path d="M42 78q8 16 16 0z" fill="#d9cdb8"/><ellipse cx="50" cy="70" rx="12" ry="8" fill="#f8f2e6"/>` +
      eyes(48, 12, 4) + `<circle cx="46" cy="70" r="1.8" fill="${INK}"/><circle cx="54" cy="70" r="1.8" fill="${INK}"/>`],
    cow: ['#ffd1dc', () =>
      `<path d="M26 34q-10-4-8-16 8 4 14 10zM74 34q10-4 8-16-8 4-14 10z" fill="#e8dcc0" stroke="#e8dcc0" stroke-width="2"/>` +
      ear(16, 46, 12, 7, '#2a2a36', '#f0a8b8') + ear(84, 46, 12, 7, '#2a2a36', '#f0a8b8') +
      `<ellipse cx="50" cy="52" rx="27" ry="29" fill="#fff"/><ellipse cx="34" cy="38" rx="10" ry="12" fill="#2a2a36"/>` +
      `<ellipse cx="50" cy="70" rx="19" ry="13" fill="#ffb3c4"/><ellipse cx="43" cy="70" rx="2.6" ry="3.6" fill="#c46a82"/><ellipse cx="57" cy="70" rx="2.6" ry="3.6" fill="#c46a82"/>` + eyes(50, 14, 4)],
    pig: ['#bde0fe', () =>
      tri('26,40 22,18 42,28', '#ff8fa8') + tri('74,40 78,18 58,28', '#ff8fa8') +
      `<circle cx="50" cy="55" r="31" fill="#ffa3b8"/><ellipse cx="50" cy="63" rx="14" ry="10.5" fill="#ff7f9c"/><ellipse cx="45" cy="63" rx="2.6" ry="3.6" fill="#b33a5b"/><ellipse cx="55" cy="63" rx="2.6" ry="3.6" fill="#b33a5b"/>` + eyes(46, 14, 4)],
    elephant: ['#ffe6a7', () =>
      `<circle cx="20" cy="46" r="17" fill="#8d9bb3"/><circle cx="20" cy="46" r="10" fill="#b4c0d4"/><circle cx="80" cy="46" r="17" fill="#8d9bb3"/><circle cx="80" cy="46" r="10" fill="#b4c0d4"/>` +
      `<ellipse cx="50" cy="48" rx="25" ry="28" fill="#a6b3ca"/><path d="M42 58h16v22q0 8-6 8t-4-6v-4q-6 2-6-6z" fill="#95a3bc"/><path d="M42 64h16M42 70h14" stroke="#7d8ba5" stroke-width="1.6" opacity=".8"/>` + eyes(46, 14, 4)],
    deer: ['#b5e48c', () =>
      `<g stroke="#8a5a2c" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M34 28L24 8M29 18l-9-2M66 28l10-20M71 18l9-2"/></g>` +
      ear(20, 36, 11, 6, '#c98a4c', '#f0c9a0') + ear(80, 36, 11, 6, '#c98a4c', '#f0c9a0') +
      `<ellipse cx="50" cy="56" rx="23" ry="29" fill="#c98a4c"/><ellipse cx="50" cy="72" rx="13" ry="10" fill="#f0d3ae"/>` +
      `<circle cx="38" cy="38" r="2.2" fill="#fff"/><circle cx="62" cy="38" r="2.2" fill="#fff"/><circle cx="50" cy="34" r="2.2" fill="#fff"/>` + eyes(52, 13, 4) + nose(70, INK, 4.2)],
    tiger: ['#ffe07a', () =>
      ear(24, 26, 10, 10, '#f2851f', '#fff0d6') + ear(76, 26, 10, 10, '#f2851f', '#fff0d6') +
      `<circle cx="50" cy="55" r="32" fill="#f58a22"/>` +
      `<path d="M50 24v12M40 26l3 10M60 26l-3 10M20 52l12 3M20 62l12-2M80 52l-12 3M80 62l-12-2" stroke="#2a1a10" stroke-width="3.2" stroke-linecap="round"/>` +
      `<ellipse cx="50" cy="68" rx="15" ry="11" fill="#fff4e0"/>` + eyes(50, 13, 4) + nose(63, '#d6485f', 4.2) + mouth(68)],
    gorilla: ['#90e0ef', () =>
      ear(18, 52, 8, 10, '#3c4152') + ear(82, 52, 8, 10, '#3c4152') +
      `<path d="M24 46q0-26 26-26t26 26v10q0 26-26 26T24 56z" fill="#454b5f"/><path d="M34 46q16-10 32 0 6 6 4 18-20 18-40 0-2-12 4-18z" fill="#c9a98c"/>` +
      `<path d="M32 44q18-8 36 0" stroke="#2c303f" stroke-width="5" fill="none" stroke-linecap="round"/>` + eyes(50, 11, 3.6) +
      `<circle cx="45" cy="62" r="2" fill="${INK}"/><circle cx="55" cy="62" r="2" fill="${INK}"/>` + mouth(70)],
  };

  const ORDER = ['horse', 'sheep', 'raccoon', 'fox', 'rabbit', 'cat', 'giraffe', 'penguin', 'bear', 'chicken',
                 'dog', 'polar', 'lion', 'goat', 'cow', 'pig', 'elephant', 'deer', 'tiger', 'gorilla'];

  window.AVATAR_IDS = ORDER;
  /* Avatar('fox') returns an <svg> string that fills its container as a circle. */
  window.Avatar = id => {
    // 'photo' = the player's own uploaded picture (USER.photo, a small square data URL)
    if (id === 'photo') return typeof USER !== 'undefined' && USER.photo ? `<img class="av" src="${USER.photo}" alt="" width="128" height="128">` : '';
    const a = L[id]; if (!a) return '';
    return `<svg class="av" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><clipPath id="avc-${id}"><circle cx="50" cy="50" r="50"/></clipPath></defs>` +
      `<g clip-path="url(#avc-${id})"><rect width="100" height="100" fill="${a[0]}"/>${a[1]()}</g></svg>`;
  };
})();
