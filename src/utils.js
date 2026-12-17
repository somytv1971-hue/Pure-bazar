import { CATEGORIES, PRODUCTS, DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD } from './data.js';

export const formatPrice = (value) => `৳${Math.round(value).toLocaleString('en-US')}`;

export const discountPercent = (product) => (
  product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0
);

export const badgeTone = (product) => {
  if (product.preorder) return 'preorder';
  if (product.isNew) return 'new';
  if (product.badge === 'Bestseller') return 'best';
  return product.oldPrice ? 'sale' : 'soft';
};

export const categoryById = (id) => CATEGORIES.find((category) => category.id === id);

export const productById = (id) => PRODUCTS.find((product) => product.id === id);

export const zoneById = (id) => DELIVERY_ZONES.find((zone) => zone.id === id) || DELIVERY_ZONES[0];

export const deliveryFeeFor = (subtotal, zoneId) => (
  subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : zoneById(zoneId).fee
);

export const orderEta = (items, zoneId) => {
  const zone = zoneById(zoneId);
  const hasPreorder = items.some((item) => productById(item.id)?.preorder);
  return hasPreorder ? '3–5 working days after pre-order is ready' : zone.eta;
};

export function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const query = {};
  new URLSearchParams(queryPart).forEach((value, key) => {
    query[key] = value;
  });
  return { path: pathPart || '/', query };
}

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked; the store still works in memory.
  }
}
