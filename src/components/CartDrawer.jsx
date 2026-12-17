import { useEffect, useRef } from 'react';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, MIN_DELIVERY_FEE } from '../data.js';
import { formatPrice } from '../utils.js';

export default function CartDrawer({ items, subtotal, onClose, onUpdateQty, onRemove, onCheckout }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  const count = items.reduce((total, item) => total + item.qty, 0);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-backdrop" onClick={onClose} aria-label="Close shopping bag" tabIndex={-1} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <header className="cart-head">
          <div>
            <span className="eyebrow">Your bag</span>
            <h2 id="cart-drawer-title">
              {count === 0 ? 'Shopping bag' : `${count} ${count === 1 ? 'item' : 'items'}`}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} ref={closeRef} aria-label="Close shopping bag">
            <X size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="empty-icon"><ShoppingBag size={28} /></span>
            <h3>Your bag is feeling light.</h3>
            <p>Fill it with honey, ghee, dates and other pantry favourites from trusted farms.</p>
            <a className="btn btn-primary" href="#/shop" onClick={onClose}>
              Start shopping <ArrowRight size={16} />
            </a>
          </div>
        ) : (
          <>
            <div className="cart-shipping">
              <p>
                <Truck size={16} aria-hidden="true" />
                {remaining > 0 ? (
                  <span>Add <strong>{formatPrice(remaining)}</strong> more for free delivery</span>
                ) : (
                  <strong>Free delivery unlocked!</strong>
                )}
              </p>
              <div className="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax={FREE_DELIVERY_THRESHOLD} aria-valuenow={Math.min(subtotal, FREE_DELIVERY_THRESHOLD)} aria-label="Progress to free delivery">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="cart-list">
              {items.map(({ product, qty }) => (
                <li className="cart-item" key={product.id}>
                  <a className="cart-thumb" href={`#/product/${product.id}`} onClick={onClose} aria-label={`View ${product.name}`}>
                    <img src={product.image} alt="" width="160" height="160" />
                  </a>
                  <div className="cart-item-info">
                    <a className="cart-item-name" href={`#/product/${product.id}`} onClick={onClose}>{product.name}</a>
                    <span className="cart-item-unit">{formatPrice(product.price)} each</span>
                    <div className="cart-item-row">
                      <div className="qty-stepper qty-sm">
                        <button type="button" onClick={() => onUpdateQty(product.id, qty - 1)} aria-label={`Decrease quantity of ${product.name}`}>
                          <Minus size={14} />
                        </button>
                        <span aria-live="polite">{qty}</span>
                        <button type="button" onClick={() => onUpdateQty(product.id, qty + 1)} aria-label={`Increase quantity of ${product.name}`} disabled={qty >= product.stock}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="cart-line-total">{formatPrice(product.price * qty)}</span>
                    </div>
                  </div>
                  <button type="button" className="cart-remove" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name} from bag`}>
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>

            <footer className="cart-foot">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="cart-note">
                {remaining > 0 ? `Delivery from ${formatPrice(MIN_DELIVERY_FEE)} is added at checkout.` : 'Your delivery is on us.'} Taxes included.
              </p>
              <button type="button" className="btn btn-primary btn-block" onClick={onCheckout}>
                Checkout <ArrowRight size={17} />
              </button>
              <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
                Continue shopping
              </button>
              <p className="cart-secure"><ShieldCheck size={14} aria-hidden="true" /> Cash on delivery · bKash · Nagad · Card</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
