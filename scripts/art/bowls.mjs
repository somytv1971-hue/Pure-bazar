// Bowl-based product illustrations: dates, cashews, almonds and lentils.
import { leaf, nameTag, bowlBody, scatterDots, dateItem, cashewShape, almondShape } from './core.mjs';

export function datesBowl({ x = 0, y = 0, s = 1 } = {}) {
  const pile = [
    [200, 204, -8, 25, 16], [164, 220, -24, 26, 17], [236, 220, 16, 26, 17],
    [134, 242, -32, 27, 18], [176, 244, -10, 28, 19], [218, 242, 8, 28, 19], [260, 244, 24, 27, 18],
    [112, 268, -18, 28, 19], [154, 270, -6, 29, 20], [198, 268, 2, 29, 20], [242, 270, 12, 29, 20], [284, 268, 22, 28, 19],
    [128, 290, -12, 27, 18], [172, 290, -2, 28, 19], [218, 290, 8, 28, 19], [264, 290, 16, 27, 18],
  ].map((a) => dateItem(...a)).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(42, 352, -155, 0.95, 'url(#leafDark)')}
    ${leaf(344, 344, -24, 0.82, 'url(#leaf)')}
    ${bowlBody(false)}
    ${pile}
    ${dateItem(350, 376, -24, 26, 17)}
    ${dateItem(372, 391, 12, 25, 16)}
    ${nameTag({ x: 200, y: 346, w: 164, h: 48, title: 'Ajwa Dates', meta: 'PREMIUM • 1 KG', titleSize: 18 })}
  </g>`;
}

export function cashewBowl({ x = 0, y = 0, s = 1 } = {}) {
  const pile = [
    [200, 200, -24, 0.95], [164, 218, -36, 0.9], [236, 216, 12, 0.95],
    [128, 242, -30, 0.9], [172, 242, -8, 0.92], [214, 240, 6, 0.92], [256, 244, 24, 0.9],
    [108, 270, -20, 0.88], [150, 268, -4, 0.9], [196, 266, 8, 0.92], [240, 268, 18, 0.9], [282, 270, 32, 0.88],
    [128, 290, -10, 0.86], [172, 288, 4, 0.88], [218, 288, 12, 0.88], [262, 290, 20, 0.86],
  ].map((a) => cashewShape(...a)).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(44, 350, -152, 0.9, 'url(#leafDark)')}
    ${leaf(342, 346, -26, 0.82, 'url(#leaf)')}
    ${bowlBody(false)}
    ${pile}
    ${cashewShape(352, 380, 18, 0.82)}
    ${cashewShape(372, 393, -20, 0.76)}
    ${nameTag({ x: 200, y: 346, w: 164, h: 48, title: 'Cashew Nuts', meta: 'JUMBO • 1 KG', titleSize: 18 })}
  </g>`;
}

export function almondBowl({ x = 0, y = 0, s = 1 } = {}) {
  const pile = [
    [200, 196, -14, 0.9], [164, 216, -34, 0.92], [236, 216, 26, 0.9],
    [130, 240, -24, 0.9], [174, 240, -6, 0.92], [216, 238, 10, 0.92], [258, 242, 30, 0.9],
    [108, 268, -16, 0.88], [148, 266, 2, 0.9], [192, 264, -8, 0.9], [236, 266, 16, 0.9], [278, 268, 28, 0.88],
    [130, 288, -4, 0.86], [174, 288, 12, 0.88], [218, 288, -10, 0.88], [262, 288, 20, 0.86],
  ].map((a) => almondShape(...a)).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(44, 350, -152, 0.9, 'url(#leafDark)')}
    ${leaf(342, 346, -26, 0.82, 'url(#leaf)')}
    ${bowlBody(false)}
    ${pile}
    ${almondShape(352, 380, 14, 0.8)}
    ${almondShape(370, 394, -24, 0.74)}
    ${nameTag({ x: 200, y: 346, w: 164, h: 48, title: 'Almond', meta: 'PREMIUM • 1 KG', titleSize: 18 })}
  </g>`;
}

export function lentilBowl({ x = 0, y = 0, s = 1 } = {}) {
  const clip = `<clipPath id="dalClip"><path d="M70 297 C86 246 136 186 200 166 C264 186 314 246 330 297 Z"/></clipPath>`;
  const dots = scatterDots({ cx: 200, cy: 294, rx: 116, ry: 118, count: 115, seed: 31, colors: ['#f8ae74', '#ef8449', '#c75a2b', '#ffc08c', '#d96a36'], rMin: 2.1, rMax: 4.2, limitY: 296, clip: 'dalClip' });
  const loose = [[98, 372, -20], [124, 394, 14], [340, 376, 24], [356, 392, -12], [300, 398, 8]]
    .map(([cx, cy, rot]) => `<ellipse cx="${cx}" cy="${cy}" rx="6.5" ry="3.8" transform="rotate(${rot} ${cx} ${cy})" fill="#e47a43"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${leaf(42, 350, -152, 0.9, 'url(#leafDark)')}
    ${leaf(342, 346, -26, 0.82, 'url(#leaf)')}
    ${bowlBody(false)}
    <defs>${clip}</defs>
    <path d="M70 297 C86 246 136 186 200 166 C264 186 314 246 330 297 Z" fill="url(#dalGrad)"/>
    <path d="M116 268 C132 220 164 190 200 178" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="8" stroke-linecap="round"/>
    ${dots}
    <g>${loose}</g>
    ${nameTag({ x: 200, y: 346, w: 164, h: 48, title: 'Masoor Dal', meta: 'DESHI • 1 KG', titleSize: 18 })}
  </g>`;
}
