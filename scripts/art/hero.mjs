// Hero still-life composition built from the same product objects.
import { DEFS, leaf, almondShape, dateItem } from './core.mjs';
import { honeyJar, oilBottle, gheeJar } from './jars.mjs';
import { gurStack } from './special.mjs';
import { datesBowl } from './bowls.mjs';

export function heroArt() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1120" role="img" aria-label="A still life of honey, ghee, mustard oil, gur and dates on a warm cream backdrop">
  <defs>
    ${DEFS}
    <linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e4c3"/><stop offset=".55" stop-color="#edd7ad"/><stop offset="1" stop-color="#dfbe86"/></linearGradient>
    <radialGradient id="heroGlow" cx="50%" cy="40%" r="58%"><stop offset="0" stop-color="#fff" stop-opacity=".66"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="900" height="1120" fill="url(#heroBg)"/>
  <circle cx="450" cy="470" r="390" fill="url(#heroGlow)"/>
  <circle cx="450" cy="470" r="372" fill="#fff" opacity=".16"/>
  <circle cx="450" cy="470" r="410" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>
  <circle cx="450" cy="470" r="440" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>
  <g opacity=".92">
    ${leaf(8, 96, 34, 1.5, 'url(#leafDark)')}
    ${leaf(34, 164, 8, 1.2, 'url(#leaf)')}
    ${leaf(892, 250, 152, 1.25, 'url(#leafDark)')}
    ${leaf(862, 196, 178, 0.95, 'url(#leaf)')}
  </g>
  <ellipse cx="450" cy="1022" rx="400" ry="82" fill="url(#floor)"/>
  <path d="M0 968 C170 930 730 930 900 968 L900 1120 L0 1120 Z" fill="#b9502f" opacity=".13"/>
  <path d="M0 1004 C200 964 700 964 900 1004" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>
  ${oilBottle({ x: 30, y: 196, s: 1.2 })}
  ${gheeJar({ x: 560, y: 264, s: 1.05 })}
  ${honeyJar({ x: 228, y: 252, s: 1.36 })}
  ${datesBowl({ x: -34, y: 622, s: 0.98 })}
  ${gurStack({ x: 432, y: 620, s: 0.98 })}
  <g>
    ${almondShape(400, 1002, 22, 1.0)}
    ${dateItem(438, 1016, -16, 26, 17)}
    ${almondShape(470, 994, -28, 0.92)}
    ${dateItem(372, 1028, 10, 24, 16)}
  </g>
  <g opacity=".85">
    ${leaf(40, 1088, 4, 1.2, 'url(#leafDark)')}
    ${leaf(856, 1090, 172, 1.1, 'url(#leafDark)')}
  </g>
</svg>`;
}
