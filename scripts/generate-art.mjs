// Generates all local product and hero illustrations into public/images.
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { frame } from './art/core.mjs';
import { honeyJar, oilBottle, gheeJar } from './art/jars.mjs';
import { gurStack, kalaBhunaBowl } from './art/special.mjs';
import { datesBowl, cashewBowl, almondBowl, lentilBowl } from './art/bowls.mjs';
import { redRiceSack, teaCaddy, comboPack } from './art/sacks.mjs';
import { heroArt } from './art/hero.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'images');
await mkdir(out, { recursive: true });

const wrap = (transform, markup) => `<g transform="${transform}">${markup}</g>`;

const files = [
  ['sundarban-honey.svg', frame('honey', 'Sundarban Honey 1kg', '#f9ebcf', '#efd5a2', wrap('translate(132 150) scale(1.33)', honeyJar({})))],
  ['black-seed-honey.svg', frame('blackseed', 'Black Seed Honey 1kg', '#f3e1c9', '#e2c39c', wrap('translate(132 150) scale(1.33)', honeyJar({ variant: 'dark' })))],
  ['mustard-oil.svg', frame('oil', 'Deshi Mustard Oil 5 litre', '#fbf0c9', '#f0db95', wrap('translate(130 148) scale(1.34)', oilBottle({})))],
  ['gawa-ghee.svg', frame('ghee', 'Gawa Ghee 1kg', '#fcf0d3', '#f2dca9', wrap('translate(132 150) scale(1.33)', gheeJar({})))],
  ['patali-gur.svg', frame('gur', 'Patali Gur 2kg', '#f4e3ce', '#e6c7a2', wrap('translate(126 122) scale(1.33)', gurStack({})))],
  ['ajwa-dates.svg', frame('dates', 'Ajwa Premium Dates 1kg', '#f3dfd2', '#e4c2ad', wrap('translate(78 34) scale(1.56)', datesBowl({})))],
  ['cashew-nuts.svg', frame('cashew', 'Cashew Nuts 1kg', '#f6ebd8', '#ead4b3', wrap('translate(78 34) scale(1.56)', cashewBowl({})))],
  ['almond.svg', frame('almond', 'Almond 1kg', '#f4e4d1', '#e6c9a9', wrap('translate(78 34) scale(1.56)', almondBowl({})))],
  ['kala-bhuna.svg', frame('kala', 'Kala Bhuna Masala 500g', '#f3dccf', '#e4bca7', wrap('translate(78 34) scale(1.56)', kalaBhunaBowl({})))],
  ['red-rice.svg', frame('rice', 'Lal Chal Red Rice 5kg', '#eae6d5', '#d6d1b6', wrap('translate(76 30) scale(1.56)', redRiceSack({})))],
  ['masoor-dal.svg', frame('dal', 'Masoor Dal 1kg', '#f7e2cc', '#edc5a2', wrap('translate(78 34) scale(1.56)', lentilBowl({})))],
  ['sylhet-tea.svg', frame('tea', 'Sylhet Black Tea 500g', '#e2e8d5', '#c5d2b5', wrap('translate(78 108) scale(1.4)', teaCaddy({})))],
  ['honey-patali-combo.svg', frame('combo', 'Honey and Patali Combo Pack', '#f6e8cf', '#e9d1aa', wrap('translate(106 118) scale(1.38)', comboPack({})))],
  ['hero-pantry.svg', heroArt()],
];

for (const [name, svg] of files) {
  await writeFile(join(out, name), `${svg.trim()}\n`, 'utf8');
}
console.log(`Wrote ${files.length} illustrations to public/images`);
