// Shared SVG building blocks for the Shuddho Bazar product illustrations.

export const DEFS = `
  <linearGradient id="honeyGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd978"/><stop offset=".45" stop-color="#eaa628"/><stop offset="1" stop-color="#a7620d"/></linearGradient>
  <linearGradient id="honeyDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8922c"/><stop offset=".45" stop-color="#9d5b12"/><stop offset="1" stop-color="#5b3107"/></linearGradient>
  <linearGradient id="oilGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe58a"/><stop offset=".5" stop-color="#efb21e"/><stop offset="1" stop-color="#c07a08"/></linearGradient>
  <linearGradient id="gheeCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7da"/><stop offset=".5" stop-color="#f5de97"/><stop offset="1" stop-color="#d5aa54"/></linearGradient>
  <linearGradient id="gurGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d28a3e"/><stop offset=".5" stop-color="#9a561b"/><stop offset="1" stop-color="#6a350d"/></linearGradient>
  <linearGradient id="gurInner" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0b76a"/><stop offset="1" stop-color="#d08b3d"/></linearGradient>
  <linearGradient id="lidGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e19d"/><stop offset=".45" stop-color="#cb9236"/><stop offset="1" stop-color="#8a5918"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9a25d"/><stop offset=".5" stop-color="#b97a35"/><stop offset="1" stop-color="#8d5723"/></linearGradient>
  <linearGradient id="labelCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#efe0c4"/></linearGradient>
  <linearGradient id="ceramic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#efe0c8"/><stop offset="1" stop-color="#d3bc98"/></linearGradient>
  <linearGradient id="ceramicDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#725a48"/><stop offset="1" stop-color="#3a2a20"/></linearGradient>
  <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#88a95f"/><stop offset="1" stop-color="#456a36"/></linearGradient>
  <linearGradient id="leafDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d8049"/><stop offset="1" stop-color="#2c4a2b"/></linearGradient>
  <linearGradient id="dateGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b482d"/><stop offset=".5" stop-color="#47271a"/><stop offset="1" stop-color="#28140d"/></linearGradient>
  <linearGradient id="almond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d59a62"/><stop offset=".55" stop-color="#9b6339"/><stop offset="1" stop-color="#734423"/></linearGradient>
  <linearGradient id="tinGreen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#587c58"/><stop offset=".45" stop-color="#34533b"/><stop offset="1" stop-color="#1e3527"/></linearGradient>
  <linearGradient id="burlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c492"/><stop offset=".55" stop-color="#c79a60"/><stop offset="1" stop-color="#a77a45"/></linearGradient>
  <linearGradient id="cork" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9ac72"/><stop offset=".55" stop-color="#b07e45"/><stop offset="1" stop-color="#8a5c2e"/></linearGradient>
  <linearGradient id="dalGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f39758"/><stop offset=".5" stop-color="#dd6c38"/><stop offset="1" stop-color="#b94e22"/></linearGradient>
  <linearGradient id="spiceGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b512b"/><stop offset=".5" stop-color="#6f3519"/><stop offset="1" stop-color="#4a210f"/></linearGradient>
  <linearGradient id="cane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3aa6d"/><stop offset="1" stop-color="#b1834a"/></linearGradient>
  <linearGradient id="caneLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5c18b"/><stop offset="1" stop-color="#c99a5e"/></linearGradient>
  <radialGradient id="floor" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5a3b12" stop-opacity=".42"/><stop offset="1" stop-color="#5a3b12" stop-opacity="0"/></radialGradient>
`;

export function brandLeaf(cx, y, color = '#a87525') {
  return `<g transform="translate(${cx} ${y})">
    <path d="M-3 1 C-3 -6 2 -10 9 -11 C10 -4 6 1 -1 1 Z" fill="${color}"/>
    <path d="M-6 5 C-2 0 2 -3 7 -5" stroke="${color}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function packLabel({
  cx, y, w, h, lines, meta, accent = '#a87525',
  titleSize = 22, brandSize = 10, metaSize = 8.5,
}) {
  const x = cx - w / 2;
  const brandY = y + h * 0.31;
  const dividerY = y + h * 0.39;
  const titleStart = y + (lines.length === 1 ? 0.66 : 0.595) * h;
  const step = titleSize * 0.98;
  const metaY = y + h * 0.93;
  const markY = y + h * 0.17;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(12, w * 0.08)}" fill="url(#labelCream)" stroke="#c9ad7f" stroke-width="1.2"/>
    <rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="7" fill="none" stroke="${accent}" stroke-opacity=".35" stroke-width="1"/>
    ${brandLeaf(cx, markY, accent)}
    <text x="${cx}" y="${brandY}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${brandSize}" font-weight="700" letter-spacing="${(brandSize * 0.3).toFixed(1)}" fill="${accent}">SHUDDHO</text>
    <line x1="${cx - w * 0.2}" x2="${cx + w * 0.2}" y1="${dividerY}" y2="${dividerY}" stroke="${accent}" stroke-opacity=".55" stroke-width="1"/>
    ${lines.map((line, i) => `<text x="${cx}" y="${(titleStart + i * step).toFixed(1)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${titleSize}" fill="#3b2a15">${line}</text>`).join('')}
    <text x="${cx}" y="${metaY.toFixed(1)}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${metaSize}" font-weight="700" letter-spacing="${(metaSize * 0.17).toFixed(1)}" fill="#8b6f4d">${meta}</text>
  </g>`;
}

export function nameTag({ x = 200, y = 346, w = 160, h = 48, title, meta, titleSize = 17 }) {
  return `<g>
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="9" fill="url(#labelCream)" stroke="#c9ad7f" stroke-width="1.2"/>
    <circle cx="${x - w / 2 + 14}" cy="${y + h / 2}" r="2.5" fill="#a87525"/>
    <text x="${x + 4}" y="${y + h * 0.47}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${titleSize}" fill="#3b2a15">${title}</text>
    <text x="${x + 4}" y="${y + h * 0.78}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="7.2" font-weight="700" letter-spacing="1.2" fill="#8b6f4d">${meta}</text>
  </g>`;
}

export function leaf(x, y, rot, s = 1, fill = 'url(#leaf)') {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M0 0 C24 -36 70 -42 104 0 C70 42 24 36 0 0 Z" fill="${fill}"/>
    <path d="M8 0 H92" stroke="#fff" stroke-opacity=".26" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

export function flower(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g fill="#ffd45c">
      <ellipse cx="0" cy="-10" rx="6" ry="9"/><ellipse cx="10" cy="0" rx="6" ry="9" transform="rotate(90 10 0)"/>
      <ellipse cx="0" cy="10" rx="6" ry="9"/><ellipse cx="-10" cy="0" rx="6" ry="9" transform="rotate(90 -10 0)"/>
    </g>
    <circle r="4.5" fill="#c28b22"/>
  </g>`;
}

export function scatterDots({ cx, cy, rx, ry, count, seed = 7, colors, rMin = 1.4, rMax = 2.8, limitY = 999, clip = '' }) {
  let s = seed;
  const rand = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    const x = cx + Math.cos(a) * rx * r;
    const y = cy + Math.sin(a) * ry * r;
    const rad = rMin + rand() * (rMax - rMin);
    if (y > limitY) continue;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="${colors[Math.floor(rand() * colors.length)]}" opacity="${(0.55 + rand() * 0.4).toFixed(2)}"/>`;
  }
  return clip ? `<g clip-path="url(#${clip})">${out}</g>` : out;
}

export function starAnise(x, y, r, rot = 0) {
  const petals = Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="${(-r * 0.62).toFixed(1)}" rx="${(r * 0.2).toFixed(1)}" ry="${(r * 0.42).toFixed(1)}" transform="rotate(${i * 45})" fill="#7e4b2c" stroke="#5a311a" stroke-width="1.2"/>`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${petals}<circle r="${(r * 0.22).toFixed(1)}" fill="#5a311a"/><circle r="${(r * 0.1).toFixed(1)}" fill="#b9865a"/></g>`;
}

export function cinnamonStick(x, y, rot, s = 1) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <rect x="-38" y="-13" width="76" height="26" rx="12" fill="#9a5f34" stroke="#6a3d1d" stroke-width="1.5"/>
    <ellipse cx="-28" cy="0" rx="12" ry="13" fill="#d19a63" stroke="#7a4a24" stroke-width="1.5"/>
    <path d="M-28 0 q5 -7 9 0 q-4 6 -8 1" fill="none" stroke="#7a4a24" stroke-width="2"/>
    <ellipse cx="29" cy="0" rx="9" ry="12" fill="#c28a55"/>
  </g>`;
}

export function bowlBody(dark = false) {
  const fill = dark ? 'url(#ceramicDark)' : 'url(#ceramic)';
  const stroke = dark ? '#2c1d15' : '#c9b38e';
  return `<ellipse cx="200" cy="386" rx="144" ry="24" fill="#4a2c0a" opacity=".2"/>
    <path d="M62 296 C70 356 114 396 200 396 C286 396 330 356 338 296 Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
    <ellipse cx="200" cy="296" rx="138" ry="36" fill="${dark ? '#4a3528' : '#f4e8d4'}" stroke="${stroke}" stroke-width="2"/>`;
}

export function dateItem(cx, cy, rot, rx = 27, ry = 18) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <ellipse rx="${rx}" ry="${ry}" fill="url(#dateGrad)" stroke="#2a150d" stroke-width="1.5"/>
    <ellipse cx="${(-rx * 0.22).toFixed(1)}" cy="${(-ry * 0.3).toFixed(1)}" rx="${(rx * 0.48).toFixed(1)}" ry="${(ry * 0.18).toFixed(1)}" fill="#fff" opacity=".14"/>
    <circle cx="${rx - 2}" cy="0" r="2.2" fill="#2a150d"/>
  </g>`;
}

export function cashewShape(cx, cy, rot, s = 1) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <path d="M-30 4 C-32 -16 -8 -26 14 -20 C30 -16 36 2 22 16 C6 28 -24 24 -30 4 Z" fill="#f5e6c9" stroke="#cfb58b" stroke-width="1.8"/>
    <path d="M-18 3 C-8 -9 8 -11 21 -2" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

export function almondShape(cx, cy, rot, s = 1) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <path d="M-32 0 C-20 -21 16 -21 32 0 C16 21 -20 21 -32 0 Z" fill="url(#almond)" stroke="#6e4323" stroke-width="1.5"/>
    <path d="M-20 0 C-6 -8 8 -7 22 0" fill="none" stroke="#f1c999" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}

export function frame(name, title, bg1, bg2, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" role="img" aria-label="${title}">
  <defs>
    ${DEFS}
    <linearGradient id="bg-${name}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>
    <radialGradient id="glow-${name}" cx="50%" cy="44%" r="55%"><stop offset="0" stop-color="#fff" stop-opacity=".52"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bg-${name})"/>
  <circle cx="400" cy="355" r="288" fill="url(#glow-${name})"/>
  <circle cx="400" cy="355" r="272" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <circle cx="400" cy="355" r="296" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="2 11" stroke-linecap="round"/>
  <path d="M40 90 C90 40 150 30 210 42" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="400" cy="664" rx="250" ry="46" fill="url(#floor)"/>
  ${content}
</svg>`;
}
