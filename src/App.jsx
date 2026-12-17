import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import HomePage from './pages/HomePage.jsx';
import ShopPage from './pages/ShopPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import WishlistPage from './pages/WishlistPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderSuccessPage from './pages/OrderSuccessPage.jsx';
import { AboutPage, HelpPage } from './pages/InfoPages.jsx';
import { parseHash, productById, readStorage, writeStorage } from './utils.js';

const CART_KEY = 'shuddho_cart_v1';
const WISH_KEY = 'shuddho_wishlist_v1';
const ORDERS_KEY = 'shuddho_orders_v1';

function loadCart() {
  const stored = readStorage(CART_KEY, []);
  if (!Array.isArray(stored)) return [];
  const quantities = new Map();
  stored.forEach((item) => {
    const product = productById(item?.id);
    const qty = Math.floor(Number(item?.qty));
    if (!product || !Number.isFinite(qty) || qty < 1) return;
    quantities.set(product.id, Math.min(product.stock, (quantities.get(product.id) || 0) + qty));
  });
  return [...quantities].map(([id, qty]) => ({ id, qty }));
}

function loadWishlist() {
  const stored = readStorage(WISH_KEY, []);
  if (!Array.isArray(stored)) return [];
  return [...new Set(stored)].filter((id) => productById(id));
}

function loadOrders() {
  const stored = readStorage(ORDERS_KEY, []);
  return Array.isArray(stored) ? stored : [];
}

function NotFoundPage() {
  return (
    <section className="empty-page container">
      <span className="eyebrow">404</span>
      <h1 className="page-title">This aisle is empty.</h1>
      <p className="page-lead">The page you were looking for has moved, or never existed. Let’s get you back to the pantry.</p>
      <a className="btn btn-primary" href="#/">Back to home</a>
    </section>
  );
}

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [cart, setCart] = useState(loadCart);
  const [wishlist, setWishlist] = useState(loadWishlist);
  const [orders, setOrders] = useState(loadOrders);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);

  useEffect(() => writeStorage(CART_KEY, cart), [cart]);
  useEffect(() => writeStorage(WISH_KEY, wishlist), [wishlist]);
  useEffect(() => writeStorage(ORDERS_KEY, orders), [orders]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const navigate = useCallback((to) => {
    const target = to.startsWith('#') ? to : `#${to}`;
    if (window.location.hash === target) window.scrollTo(0, 0);
    else window.location.hash = target;
  }, []);

  const closeCart = useCallback(() => setCartOpen(false), []);
  const openCart = useCallback(() => setCartOpen(true), []);

  const cartDetailed = useMemo(() => cart
    .map((item) => {
      const product = productById(item.id);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean), [cart]);

  const cartCount = cartDetailed.reduce((total, item) => total + item.qty, 0);
  const subtotal = cartDetailed.reduce((total, item) => total + item.product.price * item.qty, 0);

  const addToCart = useCallback((id, qty = 1, { open = true } = {}) => {
    const product = productById(id);
    if (!product) return;
    const existing = cart.find((item) => item.id === id);
    const currentQty = existing ? existing.qty : 0;
    const nextQty = Math.min(product.stock, currentQty + qty);
    if (currentQty >= product.stock) {
      showToast(`Only ${product.stock} in stock`);
    } else {
      setCart((prev) => {
        const found = prev.find((item) => item.id === id);
        if (found) return prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item));
        return [...prev, { id, qty: nextQty }];
      });
      if (nextQty < currentQty + qty) showToast(`Only ${nextQty} available — added the rest`);
    }
    if (open) setCartOpen(true);
  }, [cart, showToast]);

  const updateQty = useCallback((id, qty) => {
    const product = productById(id);
    if (!product) return;
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    const capped = Math.min(product.stock, qty);
    if (capped < qty) showToast(`Only ${product.stock} in stock`);
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: capped } : item)));
  }, [showToast]);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleWishlist = useCallback((id) => {
    const product = productById(id);
    if (!product) return;
    const saved = wishlist.includes(id);
    setWishlist((prev) => (saved ? prev.filter((item) => item !== id) : [...prev, id]));
    showToast(saved ? 'Removed from wishlist' : `${product.name} saved to wishlist`);
  }, [wishlist, showToast]);

  const buyNow = useCallback((id, qty = 1) => {
    addToCart(id, qty, { open: false });
    navigate('/checkout');
  }, [addToCart, navigate]);

  const goToCheckout = useCallback(() => {
    setCartOpen(false);
    navigate('/checkout');
  }, [navigate]);

  const placeOrder = useCallback((order) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  }, []);

  const handleSearch = useCallback((value) => {
    const trimmed = value.trim();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  }, [navigate]);

  const sharedShopProps = {
    navigate,
    onAddToCart: addToCart,
    wishlist,
    onToggleWishlist: toggleWishlist,
  };

  let page;
  if (route.path === '/') {
    page = <HomePage {...sharedShopProps} />;
  } else if (route.path === '/shop') {
    page = <ShopPage route={route} {...sharedShopProps} />;
  } else if (route.path.startsWith('/product/')) {
    page = <ProductDetailPage productId={route.path.split('/')[2]} {...sharedShopProps} onBuyNow={buyNow} />;
  } else if (route.path === '/wishlist') {
    page = <WishlistPage {...sharedShopProps} />;
  } else if (route.path === '/checkout') {
    page = <CheckoutPage items={cartDetailed} subtotal={subtotal} onUpdateQty={updateQty} onPlaceOrder={placeOrder} navigate={navigate} />;
  } else if (route.path.startsWith('/order/')) {
    page = <OrderSuccessPage orderId={route.path.split('/')[2]} orders={orders} />;
  } else if (route.path === '/about') {
    page = <AboutPage />;
  } else if (route.path === '/help') {
    page = <HelpPage />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById('main');
          main?.focus();
          main?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <Header
        route={route}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={openCart}
        onSearch={handleSearch}
        searchValue={route.query.q || ''}
      />
      <main id="main" className="site-main" tabIndex={-1}>{page}</main>
      <Footer />
      {cartOpen && (
        <CartDrawer
          items={cartDetailed}
          subtotal={subtotal}
          onClose={closeCart}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onCheckout={goToCheckout}
        />
      )}
      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
