// Gur, spice and other speciality illustrations.
import { leaf, nameTag, bowlBody, scatterDots, starAnise, cinnamonStick, flower } from './core.mjs';

export function gurStack({ x = 0, y = 0, s = 1, showTag = true } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(58, 356, -150, 0.95, 'url(#leafDark)')}
    ${leaf(338, 360, -26, 0.9, 'url(#leaf)')}
    <ellipse cx="200" cy="384" rx="150" ry="24" fill="#4a2c0a" opacity=".2"/>
    <ellipse cx="200" cy="370" rx="148" ry="36" fill="url(#ceramic)" stroke="#c9b38e" stroke-width="2"/>
    <ellipse cx="200" cy="366" rx="116" ry="24" fill="#eadbc2"/>
    <g transform="rotate(-4 150 330)">
      <rect x="64" y="296" width="168" height="82" rx="20" fill="url(#gurGrad)" stroke="#5b2e0a" stroke-opacity=".45" stroke-width="2"/>
      <rect x="76" y="304" width="144" height="10" rx="5" fill="#fff" opacity=".14"/>
      <path d="M88 322 q10 22 4 44" stroke="#5b2e0a" stroke-opacity=".2" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="rotate(5 262 326)">
      <rect x="184" y="292" width="146" height="82" rx="20" fill="url(#gurGrad)" stroke="#5b2e0a" stroke-opacity=".45" stroke-width="2"/>
      <rect x="196" y="300" width="122" height="10" rx="5" fill="#fff" opacity=".12"/>
    </g>
    <g transform="rotate(-6 180 264)">
      <rect x="104" y="222" width="164" height="86" rx="22" fill="url(#gurGrad)" stroke="#5b2e0a" stroke-opacity=".45" stroke-width="2"/>
      <rect x="118" y="231" width="136" height="11" rx="5.5" fill="#fff" opacity=".17"/>
    </g>
    <g transform="rotate(14 315 300)">
      <path d="M282 306 L318 284 L344 276 L352 306 L334 330 L298 332 Z" fill="url(#gurInner)" stroke="#9b5b20" stroke-opacity=".4" stroke-width="2"/>
      <circle cx="318" cy="300" r="2.4" fill="#8d4d18" opacity=".5"/><circle cx="330" cy="312" r="2" fill="#8d4d18" opacity=".5"/><circle cx="327" cy="292" r="1.8" fill="#fff" opacity=".35"/>
    </g>
    ${showTag ? nameTag({ x: 200, y: 350, w: 162, h: 48, title: 'Patali Gur', meta: '2 KG • WINTER HARVEST', titleSize: 17 }) : ''}
    <g fill="#9b5b20" opacity=".55">
      <circle cx="56" cy="388" r="2.4"/><circle cx="346" cy="378" r="2"/><circle cx="358" cy="392" r="2.6"/>
    </g>
  </g>`;
}

export function kalaBhunaBowl({ x = 0, y = 0, s = 1 } = {}) {
  const clip = `<clipPath id="kalaClip"><path d="M72 297 C84 256 132 184 200 166 C268 184 316 256 328 297 Z"/></clipPath>`;
  const dots = scatterDots({ cx: 200, cy: 292, rx: 112, ry: 118, count: 95, seed: 12, colors: ['#d08a4b', '#59250f', '#e2a45f', '#87401f', '#3f1b0b'], rMin: 1.3, rMax: 3.1, limitY: 294, clip: 'kalaClip' });
  const chilli = `<g transform="translate(330 286) rotate(26)">
    <path d="M0 0 C28 -6 52 2 66 22 C42 22 18 16 0 8 Z" fill="#b53a22" stroke="#7c2212" stroke-opacity=".45"/>
    <path d="M4 3 C2 -8 8 -14 18 -16" fill="none" stroke="#4d6b36" stroke-width="4" stroke-linecap="round"/>
    <path d="M8 2 C26 0 44 6 56 16" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>
  </g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(44, 352, -152, 0.9, 'url(#leafDark)')}
    ${leaf(344, 350, -28, 0.85, 'url(#leaf)')}
    ${bowlBody(true)}
    <defs>${clip}</defs>
    <path d="M72 297 C84 256 132 184 200 166 C268 184 316 256 328 297 Z" fill="url(#spiceGrad)"/>
    <path d="M116 270 C132 220 164 190 200 178" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="8" stroke-linecap="round"/>
    ${dots}
    ${starAnise(94, 268, 25, 12)}
    ${cinnamonStick(312, 286, 28, 0.85)}
    ${chilli}
    ${nameTag({ x: 200, y: 346, w: 188, h: 48, title: 'Kala Bhuna Masala', meta: 'SIGNATURE BLEND • 500 G', titleSize: 14 })}
    <g fill="#7f3d20" opacity=".55">
      <circle cx="48" cy="380" r="2.2"/><circle cx="58" cy="392" r="1.8"/><circle cx="380" cy="376" r="2.2"/>
    </g>
  </g>`;
}
