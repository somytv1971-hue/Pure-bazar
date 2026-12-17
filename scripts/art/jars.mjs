// Jar and bottle illustrations: honey, mustard oil and ghee.
import { leaf, packLabel, flower } from './core.mjs';

function dipperDecor() {
  return `<g transform="translate(306 96) rotate(-17)">
    <rect x="-3" y="0" width="16" height="170" rx="8" fill="url(#wood)"/>
    <rect x="-3" y="0" width="6" height="170" rx="3" fill="#fff" opacity=".18"/>
    <rect x="-15" y="160" width="40" height="9" rx="4.5" fill="#d59d58"/>
    <rect x="-19" y="171" width="48" height="9" rx="4.5" fill="#c68a44"/>
    <rect x="-15" y="182" width="40" height="9" rx="4.5" fill="#b97b36"/>
    <path d="M-9 191 h28 v33 q0 15 -14 21 q-14 -6 -14 -21 z" fill="#b97b36"/>
    <path d="M10 242 q6 22 -2 34" stroke="#e7a628" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="8" cy="281" r="5.5" fill="#e7a628"/>
  </g>`;
}

function blackSeedDecor() {
  const seeds = [[112, 382, -24], [134, 394, 18], [286, 382, 30], [306, 371, -15], [76, 372, 40], [322, 392, 8], [94, 394, -30], [266, 397, -6]]
    .map(([cx, cy, rot]) => `<ellipse cx="${cx}" cy="${cy}" rx="6" ry="3.5" transform="rotate(${rot} ${cx} ${cy})"/>`).join('');
  return `<g fill="#2b2017">${seeds}</g>
  <g transform="translate(300 314) rotate(24)">
    <rect x="-3" y="-8" width="14" height="66" rx="7" fill="url(#wood)"/>
    <ellipse cx="4" cy="0" rx="27" ry="16" fill="url(#wood)"/>
    <ellipse cx="4" cy="-2" rx="18" ry="9" fill="#3a2b1f"/>
    <circle cx="-2" cy="-3" r="1.6" fill="#bba98e"/><circle cx="6" cy="0" r="1.4" fill="#bba98e"/><circle cx="11" cy="-4" r="1.2" fill="#bba98e"/>
  </g>`;
}

export function honeyJar({ x = 0, y = 0, s = 1, variant = 'classic' } = {}) {
  const dark = variant === 'dark';
  const fill = dark ? 'url(#honeyDark)' : 'url(#honeyGold)';
  const lines = dark ? ['Black Seed', 'Honey'] : ['Sundarban', 'Honey'];
  const meta = dark ? '1 KG • PURE' : '1 KG • RAW WILD';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(58, 370, -160, 1, 'url(#leafDark)')}
    ${leaf(322, 378, -20, 0.9, 'url(#leaf)')}
    <ellipse cx="200" cy="384" rx="122" ry="22" fill="#4a2c0a" opacity=".22"/>
    <path d="M150 116 L150 138 C146 164 96 178 96 238 L96 344 Q96 384 138 386 L262 386 Q304 384 304 344 L304 238 C304 178 254 164 250 138 L250 116 Z" fill="${fill}" stroke="#8d5c20" stroke-opacity=".4" stroke-width="2"/>
    <ellipse cx="200" cy="374" rx="78" ry="13" fill="#5c3208" opacity=".22"/>
    <path d="M166 146 C154 160 128 174 122 208" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="9" stroke-linecap="round"/>
    <path d="M118 240 C114 280 114 316 124 342" fill="none" stroke="#fff" stroke-opacity=".36" stroke-width="7" stroke-linecap="round"/>
    <path d="M286 244 C290 286 288 322 278 346" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="5" stroke-linecap="round"/>
    <rect x="142" y="98" width="116" height="26" rx="10" fill="#fff" fill-opacity=".28" stroke="#8d5c20" stroke-opacity=".35" stroke-width="2"/>
    <rect x="134" y="46" width="132" height="58" rx="14" fill="url(#lidGold)" stroke="#7f541b" stroke-opacity=".45" stroke-width="2"/>
    <rect x="144" y="53" width="112" height="9" rx="4.5" fill="#fff" opacity=".4"/>
    <g stroke="#7f541b" stroke-opacity=".22" stroke-width="2">
      <line x1="156" y1="68" x2="156" y2="94"/><line x1="176" y1="68" x2="176" y2="94"/><line x1="196" y1="68" x2="196" y2="94"/><line x1="216" y1="68" x2="216" y2="94"/><line x1="236" y1="68" x2="236" y2="94"/>
    </g>
    <rect x="130" y="94" width="140" height="13" rx="6.5" fill="#b67d2a"/>
    ${packLabel({ cx: 200, y: 204, w: 152, h: 134, lines, meta, titleSize: 22 })}
    ${dark ? blackSeedDecor() : dipperDecor()}
  </g>`;
}

export function oilBottle({ x = 0, y = 0, s = 1 } = {}) {
  const seeds = [[78, 350, 0], [96, 346, 0], [118, 352, 0], [86, 358, 0], [108, 357, 0], [128, 347, 0]]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.4" fill="#d39c1d"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(60, 372, -155, 0.9, 'url(#leafDark)')}
    ${leaf(324, 376, -24, 0.85, 'url(#leaf)')}
    <ellipse cx="200" cy="386" rx="108" ry="20" fill="#4a2c0a" opacity=".22"/>
    <path d="M182 118 L182 152 C180 176 138 190 138 236 L138 344 Q138 386 178 388 L222 388 Q262 386 262 344 L262 236 C262 190 220 176 218 152 L218 118 Z" fill="url(#oilGold)" stroke="#8f621c" stroke-opacity=".4" stroke-width="2"/>
    <ellipse cx="200" cy="376" rx="50" ry="10" fill="#6f4307" opacity=".22"/>
    <path d="M166 190 C154 204 152 226 152 248" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/>
    <path d="M248 234 C252 268 252 308 246 338" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>
    <rect x="174" y="102" width="52" height="24" rx="8" fill="#fff" fill-opacity=".3" stroke="#8f621c" stroke-opacity=".35" stroke-width="2"/>
    <rect x="176" y="58" width="48" height="50" rx="7" fill="url(#cork)" stroke="#7f562b" stroke-opacity=".4" stroke-width="2"/>
    <rect x="183" y="63" width="10" height="38" rx="5" fill="#fff" opacity=".2"/>
    ${packLabel({ cx: 200, y: 222, w: 112, h: 126, lines: ['Deshi', 'Mustard Oil'], meta: '5 L • COLD PRESSED', titleSize: 17, brandSize: 8.8, metaSize: 6.8 })}
    <g>
      <ellipse cx="102" cy="384" rx="46" ry="16" fill="#4a2c0a" opacity=".18"/>
      <path d="M64 352 Q102 406 140 352 Z" fill="url(#wood)"/>
      <ellipse cx="102" cy="352" rx="38" ry="12" fill="#f3c548"/>
      ${seeds}
    </g>
    <g stroke="#5e7d42" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M322 388 C320 350 328 322 344 298"/><path d="M318 388 C300 356 296 332 286 316"/>
    </g>
    ${flower(344, 292, 1)}${flower(308, 306, 0.8)}${flower(284, 312, 0.7)}
  </g>`;
}

export function gheeJar({ x = 0, y = 0, s = 1 } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(54, 374, -158, 0.95, 'url(#leafDark)')}
    ${leaf(326, 376, -22, 0.9, 'url(#leaf)')}
    <ellipse cx="200" cy="386" rx="132" ry="24" fill="#4a2c0a" opacity=".22"/>
    <path d="M130 152 L130 166 C118 182 78 194 78 250 L78 344 Q78 384 124 386 L276 386 Q322 384 322 344 L322 250 C322 194 282 182 270 166 L270 152 Z" fill="url(#gheeCream)" stroke="#a87b34" stroke-opacity=".38" stroke-width="2"/>
    <ellipse cx="200" cy="374" rx="98" ry="14" fill="#a27020" opacity=".2"/>
    <path d="M116 236 C110 272 110 314 124 342" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="9" stroke-linecap="round"/>
    <path d="M294 244 C298 282 296 318 286 344" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>
    <rect x="124" y="142" width="152" height="26" rx="10" fill="#fff" fill-opacity=".3" stroke="#a87b34" stroke-opacity=".35" stroke-width="2"/>
    <rect x="118" y="94" width="164" height="60" rx="16" fill="url(#lidGold)" stroke="#7f541b" stroke-opacity=".45" stroke-width="2"/>
    <rect x="128" y="101" width="144" height="9" rx="4.5" fill="#fff" opacity=".4"/>
    <rect x="114" y="144" width="172" height="13" rx="6.5" fill="#b67d2a"/>
    ${packLabel({ cx: 200, y: 204, w: 156, h: 134, lines: ['Pure Gawa', 'Ghee'], meta: '1 KG • SLOW-CHURNED', titleSize: 21 })}
    <g>
      <ellipse cx="88" cy="386" rx="50" ry="14" fill="#4a2c0a" opacity=".16"/>
      <ellipse cx="88" cy="378" rx="44" ry="14" fill="url(#labelCream)" stroke="#c9ad7f" stroke-width="2"/>
      <rect x="58" y="352" width="30" height="26" rx="6" fill="#fff9e2" stroke="#d8c08a"/>
      <rect x="82" y="346" width="32" height="30" rx="6" fill="#fffdf2" stroke="#d8c08a"/>
      <rect x="72" y="336" width="28" height="26" rx="6" fill="#fff4d0" stroke="#d8c08a"/>
    </g>
  </g>`;
}
