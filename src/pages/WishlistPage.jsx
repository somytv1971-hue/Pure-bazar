import { ArrowRight, ChevronRight, Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { productById } from '../utils.js';

export default function WishlistPage({ wishlist, onAddToCart, onToggleWishlist }) {
  const saved = wishlist.map(productById).filter(Boolean);

  return (
    <div className="wishlist-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" /><span>Wishlist</span>
            </nav>
            <span className="eyebrow">Your list</span>
            <h1>Saved for later.</h1>
            <p>Your favourite jars and sacks, kept in one place. Move them to your bag whenever you are ready.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {saved.length > 0 ? (
            <>
              <div className="section-head">
                <div>
                  <span className="eyebrow">Favourites</span>
                  <h2>{saved.length} {saved.length === 1 ? 'saved product' : 'saved products'}</h2>
                </div>
                <a className="text-link" href="#/shop">Keep browsing <ArrowRight size={16} aria-hidden="true" /></a>
              </div>
              <div className="product-grid cols-4">
                {saved.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    wished
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <span className="empty-icon"><Heart size={28} aria-hidden="true" /></span>
              <h2>No favourites yet.</h2>
              <p>Tap the heart on any product to keep it here for later. Your list stays saved on this device.</p>
              <a className="btn btn-primary" href="#/shop">Browse the pantry <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
