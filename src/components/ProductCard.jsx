import { Heart, ShoppingBag, Star } from 'lucide-react';
import { badgeTone, categoryById, discountPercent, formatPrice } from '../utils.js';

export default function ProductCard({ product, wished, onAddToCart, onToggleWishlist }) {
  const category = categoryById(product.category);
  const discount = discountPercent(product);
  const tone = badgeTone(product);

  return (
    <article className="product-card">
      <div className="product-media" style={{ backgroundColor: category?.tint || '#f4ead9' }}>
        <a className="product-media-link" href={`#/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} width="800" height="800" loading="lazy" />
        </a>
        {product.badge && <span className={`product-badge badge-${tone}`}>{product.badge}</span>}
        <button
          type="button"
          className={`wish-toggle ${wished ? 'is-active' : ''}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
        >
          <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span className="product-cat">{category?.name}</span>
          <span className="product-rating">
            <Star size={13} fill="currentColor" aria-hidden="true" />
            {product.rating.toFixed(1)} <span>({product.reviews})</span>
          </span>
        </div>
        <h3 className="product-title">
          <a href={`#/product/${product.id}`}>{product.name}</a>
        </h3>
        <p className="product-tagline">{product.tagline}</p>
        <div className="product-foot">
          <div className="price-group">
            <span className="price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="price-old">{formatPrice(product.oldPrice)}</span>
                <span className="price-off">-{discount}%</span>
              </>
            )}
          </div>
          <button
            type="button"
            className="add-btn"
            onClick={() => onAddToCart(product.id)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
