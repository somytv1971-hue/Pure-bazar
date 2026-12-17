// Grain sack, tea caddy and combo hamper illustrations.
import { leaf, packLabel, scatterDots } from './core.mjs';
import { honeyJar, gheeJar } from './jars.mjs';

export function redRiceSack({ x = 0, y = 0, s = 1 } = {}) {
  const clip = `<clipPath id="riceClip"><path d="M128 222 C142 168 176 146 200 142 C224 146 258 168 272 222 Z"/></clipPath>`;
  const grains = scatterDots({ cx: 200, cy: 214, rx: 62, ry: 64, count: 70, seed: 44, colors: ['#c0563a', '#9f3c26', '#dd7a5a', '#b4482d'], rMin: 2.4, rMax: 4.4, limitY: 224, clip: 'riceClip' });
  const spill = [[76, 384, -18], [92, 394, 16], [60, 392, 30], [112, 398, -8], [44, 380, 18]]
    .map(([cx, cy, rot]) => `<ellipse cx="${cx}" cy="${cy}" rx="5" ry="2.8" transform="rotate(${rot} ${cx} ${cy})" fill="#b84a31"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(42, 352, -152, 0.92, 'url(#leafDark)')}
    ${leaf(346, 342, -24, 0.82, 'url(#leaf)')}
    <ellipse cx="200" cy="388" rx="148" ry="22" fill="#4a2c0a" opacity=".2"/>
    <defs>${clip}</defs>
    <path d="M128 222 C142 168 176 146 200 142 C224 146 258 168 272 222 Z" fill="#b44a32"/>
    <path d="M152 204 C162 176 180 160 200 152" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="6" stroke-linecap="round"/>
    ${grains}
    <path d="M124 224 C112 268 104 308 104 344 Q104 386 148 388 L252 388 Q296 386 296 344 C296 308 288 268 276 224 Z" fill="url(#burlap)" stroke="#8b6438" stroke-opacity=".4" stroke-width="2"/>
    <g stroke="#7d5a31" stroke-opacity=".16" stroke-width="2" fill="none">
      <path d="M112 300 Q200 322 288 300"/><path d="M110 330 Q200 354 290 330"/><path d="M126 250 Q200 270 274 250"/>
      <line x1="156" y1="252" x2="146" y2="380"/><line x1="244" y1="252" x2="254" y2="380"/>
    </g>
    <path d="M118 218 Q200 250 282 218 L284 242 Q200 274 116 242 Z" fill="#c59762" stroke="#8b6438" stroke-opacity=".4" stroke-width="2"/>
    <path d="M128 226 Q200 254 272 226" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>
    <path d="M122 258 Q200 284 278 258" fill="none" stroke="#6e4a28" stroke-width="4"/>
    ${packLabel({ cx: 200, y: 264, w: 122, h: 106, lines: ['Lal Chal', 'Red Rice'], meta: '5 KG • FARM FRESH', titleSize: 18, brandSize: 8.8, metaSize: 6.6 })}
    <g>
      <ellipse cx="330" cy="386" rx="52" ry="15" fill="#4a2c0a" opacity=".16"/>
      <path d="M292 350 Q330 402 368 350 Z" fill="url(#wood)" stroke="#7f562b" stroke-opacity=".3"/>
      <ellipse cx="330" cy="350" rx="38" ry="12" fill="#d9b17a"/>
      <path d="M300 350 C308 322 352 322 360 350 Z" fill="#b44a32"/>
      <g fill="#da765a"><circle cx="318" cy="342" r="3"/><circle cx="332" cy="336" r="3.2"/><circle cx="344" cy="344" r="2.8"/><circle cx="326" cy="348" r="2.6"/><circle cx="340" cy="352" r="2.6"/></g>
    </g>
    <g>${spill}</g>
  </g>`;
}

export function teaCaddy({ x = 0, y = 0, s = 1 } = {}) {
  const loose = [[82, 384, -22], [102, 394, 14], [330, 398, -8], [356, 390, 26]]
    .map(([cx, cy, rot]) => `<ellipse cx="${cx}" cy="${cy}" rx="6" ry="3.4" transform="rotate(${rot} ${cx} ${cy})" fill="#2f4a2f"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(42, 350, -152, 0.9, 'url(#leafDark)')}
    ${leaf(352, 342, -24, 0.8, 'url(#leaf)')}
    <ellipse cx="230" cy="392" rx="168" ry="22" fill="#2f3f21" opacity=".22"/>
    <rect x="72" y="176" width="172" height="212" rx="24" fill="url(#tinGreen)" stroke="#1a3023" stroke-opacity=".5" stroke-width="2"/>
    <rect x="88" y="198" width="14" height="156" rx="7" fill="#fff" opacity=".1"/>
    <rect x="84" y="368" width="148" height="8" rx="4" fill="#000" opacity=".14"/>
    <rect x="62" y="132" width="192" height="58" rx="18" fill="url(#lidGold)" stroke="#7f541b" stroke-opacity=".45" stroke-width="2"/>
    <rect x="74" y="140" width="168" height="9" rx="4.5" fill="#fff" opacity=".4"/>
    <rect x="68" y="178" width="180" height="14" rx="7" fill="#b67d2a"/>
    <ellipse cx="158" cy="128" rx="26" ry="10" fill="url(#lidGold)" stroke="#7f541b" stroke-opacity=".4" stroke-width="2"/>
    ${packLabel({ cx: 158, y: 218, w: 122, h: 136, lines: ['Sylhet', 'Black Tea'], meta: '500 G • LEAF', titleSize: 19, brandSize: 9, metaSize: 6.6 })}
    <g>
      <ellipse cx="322" cy="388" rx="68" ry="15" fill="url(#ceramic)" stroke="#c9b38e" stroke-width="2"/>
      <path d="M362 338 Q390 336 386 354 Q382 370 356 366" fill="none" stroke="#e3d1b3" stroke-width="9" stroke-linecap="round"/>
      <path d="M280 326 L364 326 L354 370 Q348 384 322 384 Q296 384 290 370 Z" fill="url(#ceramic)" stroke="#c9b38e" stroke-width="2"/>
      <path d="M290 340 Q296 370 318 378" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="322" cy="326" rx="42" ry="11" fill="#f7ecd8" stroke="#c9b38e" stroke-width="2"/>
      <ellipse cx="322" cy="328" rx="36" ry="8" fill="#b56320"/>
      <ellipse cx="312" cy="325" rx="12" ry="2.5" fill="#fff" opacity=".22"/>
      <g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round">
        <path d="M306 300 q-10 -16 2 -28 q10 -10 2 -24" transform="translate(0 30)"/>
        <path d="M334 300 q10 -16 -2 -28 q-10 -10 -2 -22" transform="translate(0 22)"/>
      </g>
    </g>
    <g>${loose}</g>
  </g>`;
}

export function comboPack({ x = 0, y = 0, s = 1 } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(40, 368, -155, 0.9, 'url(#leafDark)')}
    ${leaf(352, 356, -24, 0.85, 'url(#leaf)')}
    <ellipse cx="200" cy="388" rx="156" ry="24" fill="#4a2c0a" opacity=".2"/>
    <path d="M94 286 C94 72 306 72 306 286" fill="none" stroke="#b78a4f" stroke-width="16" stroke-linecap="round"/>
    <path d="M94 286 C94 72 306 72 306 286" fill="none" stroke="#e3bf88" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    ${gheeJar({ x: 6, y: 128, s: 0.5 })}
    ${honeyJar({ x: 146, y: 98, s: 0.58 })}
    <g transform="translate(238 255) rotate(6)">
      <rect x="-10" y="0" width="92" height="64" rx="16" fill="url(#gurGrad)" stroke="#5b2e0a" stroke-opacity=".4" stroke-width="2"/>
      <rect x="0" y="8" width="72" height="9" rx="4.5" fill="#fff" opacity=".16"/>
    </g>
    <g transform="translate(274 300) rotate(-4)">
      <rect x="-12" y="0" width="86" height="54" rx="16" fill="url(#gurInner)" stroke="#9b5b20" stroke-opacity=".4" stroke-width="2"/>
    </g>
    <path d="M76 286 L324 286 L302 382 Q298 392 286 392 L114 392 Q102 392 98 382 Z" fill="url(#cane)" stroke="#9b7040" stroke-opacity=".45" stroke-width="2"/>
    <g stroke="#9b7040" stroke-opacity=".35" stroke-width="2" fill="none">
      <path d="M88 310 Q200 336 312 310"/><path d="M94 334 Q200 362 306 334"/><path d="M100 358 Q200 386 300 358"/>
      <line x1="130" y1="290" x2="122" y2="388"/><line x1="168" y1="290" x2="162" y2="390"/><line x1="208" y1="290" x2="208" y2="392"/><line x1="248" y1="290" x2="254" y2="390"/><line x1="284" y1="290" x2="294" y2="386"/>
    </g>
    <rect x="66" y="274" width="268" height="22" rx="11" fill="url(#caneLight)" stroke="#9b7040" stroke-opacity=".45" stroke-width="2"/>
    <rect x="76" y="278" width="248" height="5" rx="2.5" fill="#fff" opacity=".25"/>
    <g transform="translate(200 294)">
      <path d="M-4 4 Q-14 20 -22 30" stroke="#b5502f" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M4 4 Q14 20 22 30" stroke="#b5502f" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M0 0 C-30 -24 -46 -4 -27 6 C-16 12 -6 6 0 0 Z" fill="#b5502f" stroke="#8b351d" stroke-opacity=".4"/>
      <path d="M0 0 C30 -24 46 -4 27 6 C16 12 6 6 0 0 Z" fill="#c25a36" stroke="#8b351d" stroke-opacity=".4"/>
      <circle r="9" fill="#d0704c" stroke="#8b351d" stroke-opacity=".4"/>
    </g>
    <rect x="134" y="330" width="132" height="52" rx="10" fill="url(#labelCream)" stroke="#c9ad7f" stroke-width="1.5"/>
    <text x="200" y="350" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="15" fill="#3b2a15">Honey &amp; Patali</text>
    <text x="200" y="366" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="7" font-weight="700" letter-spacing="1.2" fill="#8b6f4d">COMBO PACK • SAVE ৳250</text>
  </g>`;
}
