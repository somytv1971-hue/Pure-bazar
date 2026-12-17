import { useEffect, useState } from 'react';
import {
  ArrowRight, Check, ChevronRight, Clock, Heart, Minus, Plus,
  RotateCcw, ShieldCheck, ShoppingBag, Star, Truck,
} from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { FREE_DELIVERY_THRESHOLD, MIN_DELIVERY_FEE, PRODUCTS } from '../data.js';
import { badgeTone, categoryById, discountPercent, formatPrice, productById } from '../utils.js';

function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} fill="currentColor" />)}
    </span>
  );
}

export default function ProductDetailPage({ productId, onAddToCart, wishlist, onToggleWishlist, onBuyNow }) {
  const product = productById(productId);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [productId]);

  if (!product) {
    return (
      <section className="empty-page container">
        <span className="eyebrow">Product not found</span>
        <h1 className="page-title">We couldn’t find that jar.</h1>
        <p className="page-lead">It may have sold out or moved. Browse the pantry to find something just as good.</p>
        <a className="btn btn-primary" href="#/shop">Back to the pantry</a>
      </section>
    );
  }

  const category = categoryById(product.category);
  const discount = discountPercent(product);
  const wished = wishlist.includes(product.id);
  const tone = badgeTone(product);
  const related = PRODUCTS
    .filter((item) => item.id !== product.id)
    .sort((a, b) => (
      Number(b.category === product.category) - Number(a.category === product.category)
      || Number(b.featured) - Number(a.featured)
      || b.sold - a.sold
    ))
    .slice(0, 4);

  return (
    <div className="product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" />
          <a href="#/shop">Shop</a><ChevronRight size={13} aria-hidden="true" />
          <a href={`#/shop?category=${category.id}`}>{category.name}</a><ChevronRight size={13} aria-hidden="true" />
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          <div className="product-gallery">
            <div className="gallery-main" style={{ backgroundColor: category.tint }}>
              <img src={product.image} alt={product.name} width="800" height="800" />
              {product.badge && <span className={`product-badge badge-${tone}`}>{product.badge}</span>}
              {discount > 0 && <span className="gallery-save">Save {formatPrice(product.oldPrice - product.price)}</span>}
            </div>
            <div className="gallery-perks">
              <div><Truck size={19} aria-hidden="true" /><span><strong>Fast delivery</strong><small>1–2 days inside Dhaka</small></span></div>
              <div><ShieldCheck size={19} aria-hidden="true" /><span><strong>Purity checked</strong><small>Small-batch, hand-verified</small></span></div>
              <div><RotateCcw size={19} aria-hidden="true" /><span><strong>7-day returns</strong><small>On damaged or wrong items</small></span></div>
            </div>
          </div>

          <div className="product-info-panel">
            <div className="product-info-top">
              <a className="product-cat-pill" href={`#/shop?category=${category.id}`} style={{ backgroundColor: category.tint }}>
                {category.name}
              </a>
              <span className={`stock-pill ${product.preorder ? 'is-pre' : ''}`}>
                <span className="dot" aria-hidden="true" />
                {product.preorder ? 'Made to order' : product.stock > 5 ? 'In stock' : `Only ${product.stock} left`}
              </span>
            </div>

            <h1>{product.name}</h1>
            <p className="product-detail-tagline">{product.tagline}</p>

            <div className="product-detail-rating">
              <Stars />
              <strong>{product.rating.toFixed(1)}</strong>
              <span>· {product.reviews} reviews</span>
              <span>· Sold {product.sold}+ times</span>
            </div>

            <div className="product-price-row">
              <span className="detail-price">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <>
                  <s>{formatPrice(product.oldPrice)}</s>
                  <span className="save-pill">Save {discount}%</span>
                </>
              )}
            </div>
            <p className="price-note">
              Inclusive of all taxes.{' '}
              {product.price >= FREE_DELIVERY_THRESHOLD
                ? 'This item qualifies for free delivery.'
                : `Free delivery when your bag reaches ${formatPrice(FREE_DELIVERY_THRESHOLD)}.`}
            </p>

            <p className="product-detail-desc">{product.description}</p>

            <ul className="highlight-list">
              {product.highlights.map((highlight) => (
                <li key={highlight}><Check size={16} aria-hidden="true" />{highlight}</li>
              ))}
            </ul>

            {product.preorder && (
              <div className="preorder-note">
                <Clock size={17} aria-hidden="true" />
                <p>
                  <strong>Pre-order item:</strong> made fresh in small batches and ships in 3–5 working days.
                </p>
              </div>
            )}

            <div className="purchase-row">
              <div className="qty-stepper qty-lg">
                <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
                  <Minus size={16} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((value) => Math.min(product.stock, value + 1))} aria-label="Increase quantity" disabled={qty >= product.stock}>
                  <Plus size={16} />
                </button>
              </div>
              <button type="button" className="btn btn-primary btn-grow" onClick={() => onAddToCart(product.id, qty)}>
                <ShoppingBag size={18} aria-hidden="true" /> Add to bag
              </button>
              <button type="button" className="btn btn-dark btn-grow" onClick={() => onBuyNow(product.id, qty)}>
                Buy now
              </button>
              <button
                type="button"
                className={`btn-save ${wished ? 'is-active' : ''}`}
                onClick={() => onToggleWishlist(product.id)}
                aria-pressed={wished}
                aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart size={19} fill={wished ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
            </div>

            <div className="product-facts">
              <div><small>Origin</small><strong>{product.origin}</strong></div>
              <div><small>Category</small><strong>{category.name}</strong></div>
              <div><small>Availability</small><strong>{product.preorder ? 'Pre-order' : `${product.stock} in stock`}</strong></div>
            </div>

            <div className="delivery-card">
              <Truck size={20} aria-hidden="true" />
              <div>
                <strong>Delivery across Bangladesh</strong>
                <p>Delivery from {formatPrice(MIN_DELIVERY_FEE)} across Bangladesh. Free on orders of {formatPrice(FREE_DELIVERY_THRESHOLD)} or more.</p>
              </div>
            </div>
          </div>
        </div>

        <section className="related-section">
          <div className="section-head">
            <div>
              <span className="eyebrow">You may also like</span>
              <h2>Pairs well with</h2>
            </div>
            <a className="text-link" href="#/shop">Shop all <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="product-grid cols-4">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                wished={wishlist.includes(item.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
