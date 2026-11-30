const face = (cx, cy) =>
  `<circle cx="${cx - 7}" cy="${cy}" r="3" fill="#222"/>
  <circle cx="${cx + 7}" cy="${cy}" r="3" fill="#222"/>
  <circle cx="${cx - 6}" cy="${cy - 1}" r="1" fill="#fff"/>
  <circle cx="${cx + 8}" cy="${cy - 1}" r="1" fill="#fff"/>
  <path d="M${cx - 5} ${cy + 6}q5 5 10 0" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="${cx - 12}" cy="${cy + 5}" r="2.5" fill="#ff8aa0" opacity=".75"/>
  <circle cx="${cx + 12}" cy="${cy + 5}" r="2.5" fill="#ff8aa0" opacity=".75"/>`;

const svg = (body) =>
     `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
 ${body}
  </svg>`;

const S = 'stroke="#3a2412" stroke-width="2" stroke-linejoin="round"';

export const ICONS = {
  pizza: svg(
    `<path d="M8 14Q32 4 56 14L32 60Z" fill="#ffc247" ${S}/>
    <path d="M8 14Q32 4 56 14L53 20Q32 11 11 20Z" fill="#e8913a" ${S}/>
    <circle cx="22" cy="25" r="4" fill="#d9362b"/>
    <circle cx="43" cy="25" r="4" fill="#d9362b"/>
    <circle cx="32" cy="48" r="4" fill="#d9362b"/>
    ${face(32, 32)}`,
  ),
  burger: svg(
    `<path d="M10 30Q10 9 32 9Q54 9 54 30Z" fill="#e8913a" ${S}/>
    <ellipse cx="20" cy="15" rx="2" ry="1" fill="#fff6d8"/>
    <ellipse cx="44" cy="15" rx="2" ry="1" fill="#fff6d8"/>
    <path d="M8 31q6 7 12 0q6 7 12 0q6 7 12 0q6 7 12 0v3H8Z" fill="#6bc04b" ${S}/>
    <rect x="10" y="37" width="44" height="9" rx="4" fill="#7a4325" ${S}/>
    <path d="M10 48H54Q54 58 44 58H20Q10 58 10 48Z" fill="#e8913a" ${S}/>
    ${face(32, 21)}`,
  ),
  fries: svg(
    `<rect x="16" y="10" width="8" height="28" rx="2" fill="#ffd54a" ${S}/>
    <rect x="25" y="5" width="8" height="32" rx="2" fill="#ffe27a" ${S}/>
    <rect x="34" y="9" width="8" height="30" rx="2" fill="#ffd54a" ${S}/>
    <rect x="42" y="13" width="7" height="26" rx="2" fill="#ffe27a" ${S}/>
    <path d="M13 34L18 59H46L51 34Z" fill="#e53935" ${S}/>
    ${face(32, 46)}`,
  ),
  hotdog: svg(
    `<rect x="6" y="26" width="52" height="27" rx="13" fill="#f0b25a" ${S}/>
    <rect x="3" y="19" width="58" height="16" rx="8" fill="#d9483b" ${S}/>
    <path d="M10 27q4-6 8 0t8 0t8 0t8 0t8 0" stroke="#ffd54a" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${face(32, 44)}`,
  ),
  donut: svg(
    `<circle cx="32" cy="32" r="27" fill="#e9a15b" ${S}/>
    <circle cx="32" cy="31" r="23" fill="#ff7eb3" ${S}/>
    <circle cx="32" cy="48" r="5" fill="#e9a15b"/>
    <rect x="14" y="20" width="5" height="2" rx="1" fill="#fff" transform="rotate(30 16 21)"/>
    <rect x="45" y="18" width="5" height="2" rx="1" fill="#ffe27a" transform="rotate(-40 47 19)"/>
    <rect x="48" y="34" width="5" height="2" rx="1" fill="#7fe0ff" transform="rotate(60 50 35)"/>
    <rect x="11" y="36" width="5" height="2" rx="1" fill="#ffe27a" transform="rotate(-20 13 37)"/>
    ${face(32, 27)}`,
  ),
  icecream: svg(
    `<path d="M19 32L32 61L45 32Z" fill="#e8a45a" ${S}/>
    <path d="M24 40L38 40M27 48L37 48" stroke="#b9763a" stroke-width="1.5"/>
    <circle cx="20" cy="31" r="6" fill="#ffb3d1" ${S}/>
    <circle cx="44" cy="31" r="6" fill="#ffb3d1" ${S}/>
    <circle cx="32" cy="24" r="16" fill="#ffb3d1" ${S}/>
    <circle cx="32" cy="7" r="4.5" fill="#e53935" ${S}/>
    ${face(32, 25)}`,
  ),
  taco: svg(
    `<path d="M5 48A27 27 0 0 1 59 48Z" fill="#f5c35b" ${S}/>
    <path d="M11 30q4-9 8 0t8 0t8 0t8 0t8 0v4H11Z" fill="#6bc04b" ${S}/>
    <circle cx="20" cy="26" r="3" fill="#e53935"/>
    <circle cx="44" cy="24" r="3" fill="#e53935"/>
    ${face(32, 38)}`,
  ),
  drumstick: svg(
    `<path d="M38 38L53 53" stroke="#f3e9d2" stroke-width="8" stroke-linecap="round"/>
    <circle cx="52" cy="58" r="4" fill="#f3e9d2"/>
    <circle cx="58" cy="52" r="4" fill="#f3e9d2"/>
    <ellipse cx="28" cy="26" rx="21" ry="19" fill="#c8702e" ${S}/>
    <path d="M13 16Q22 8 34 10" stroke="#e09a56" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${face(28, 27)}`,
  ),
  ramen: svg(
    `<path d="M40 3L52 25M47 2L59 24" stroke="#8b5a2b" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M6 30H58Q58 56 32 58Q6 56 6 30Z" fill="#e5484d" ${S}/>
    <ellipse cx="32" cy="30" rx="26" ry="7" fill="#f2c46b" ${S}/>
    <path d="M12 29q4-3 8 0t8 0t8 0t8 0" stroke="#fff3c4" stroke-width="2" fill="none"/>
    <circle cx="19" cy="29" r="5" fill="#fff" ${S}/>
    <circle cx="19" cy="29" r="2.4" fill="#ffb300"/>
    ${face(32, 45)}`,
  ),
  cake: svg(
    `<rect x="10" y="22" width="44" height="33" rx="5" fill="#f6c177" ${S}/>
    <path d="M10 28q0-10 10-10H44q10 0 10 10q-4 8-9 0q-4 8-9 0q-4 8-9 0q-4 8-9 0q-4 8-8 0Z" fill="#ff8fb8" ${S}/>
    <circle cx="32" cy="13" r="5" fill="#e53935" ${S}/>
    ${face(32, 43)}`,
  ),
};
