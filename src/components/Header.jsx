import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, ChevronRight, Heart, Menu, Phone, Search, ShoppingBag, Truck, X } from 'lucide-react';
import { CATEGORIES, FREE_DELIVERY_THRESHOLD } from '../data.js';
import { formatPrice } from '../utils.js';

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <rect width="48" height="48" rx="14" fill="#24402a" />
        <path d="M14 33c0-11 7-19 22-20 1 13-6 21-18 21" fill="#e9b04a" />
        <path d="M13 37c4-8 10-13 18-17" fill="none" stroke="#fff8ea" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M21 28c3 0 5.5-.8 8-2.4" fill="none" stroke="#fff8ea" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Brand({ onClick }) {
  return (
    <a href="#/" className="brand" aria-label="Shuddho Bazar home" onClick={onClick}>
      <BrandMark />
      <span className="brand-text">
        <span className="brand-name">Shuddho</span>
        <span className="brand-sub">Bazar · Pure pantry</span>
      </span>
    </a>
  );
}

export default function Header({ route, cartCount, wishlistCount, onOpenCart, onSearch, searchValue }) {
  const [query, setQuery] = useState(searchValue);
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const ddRef = useRef(null);
  const menuBtnRef = useRef(null);
  const menuCloseRef = useRef(null);

  useEffect(() => {
    setQuery(searchValue);
    setMenuOpen(false);
    setCatOpen(false);
  }, [route.path, searchValue]);

  useEffect(() => {
    if (!catOpen) return undefined;
    const onDown = (event) => {
      if (ddRef.current && !ddRef.current.contains(event.target)) setCatOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [catOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuCloseRef.current?.focus();
    const desktop = window.matchMedia('(min-width: 961px)');
    const onDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
      desktop.removeEventListener('change', onDesktop);
      menuBtnRef.current?.focus();
    };
  }, [menuOpen]);

  const submit = (event) => {
    event.preventDefault();
    onSearch(query);
    setMenuOpen(false);
    setCatOpen(false);
  };

  const isShop = route.path === '/shop';
  const activeCat = route.query.category || '';
  const navLinks = [
    { label: 'Home', href: '#/', active: route.path === '/' },
    { label: 'Shop All', href: '#/shop', active: isShop && !activeCat && route.query.offer !== '1' && !route.query.q },
    { label: 'Offer Zone', href: '#/shop?offer=1', active: isShop && route.query.offer === '1', accent: true },
    { label: 'Combos', href: '#/shop?category=combos', active: isShop && activeCat === 'combos' },
  ];

  return (
    <>
      <div className="announce">
        <div className="container announce-inner">
          <p><Truck size={15} aria-hidden="true" /> Free delivery on orders of {formatPrice(FREE_DELIVERY_THRESHOLD)} or more</p>
          <span>Cash on delivery available · Deshi food, delivered with care</span>
        </div>
      </div>

      <header className="site-header">
        <div className="header-main">
          <div className="container header-inner">
            <button type="button" className="icon-btn menu-btn" ref={menuBtnRef} onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>

            <Brand />

            <form className="header-search" onSubmit={submit} role="search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search honey, ghee, dates…"
                aria-label="Search products"
              />
              <button type="submit" className="search-submit">Search</button>
            </form>

            <div className="header-actions">
              <a className="icon-btn wish-link" href="#/wishlist" aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? 'item' : 'items'}`}>
                <Heart size={21} aria-hidden="true" />
                <span className="action-label">Wishlist</span>
                {wishlistCount > 0 && <span className="count-dot">{wishlistCount}</span>}
              </a>
              <button type="button" className="bag-btn" onClick={onOpenCart} aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
                <span className="bag-icon">
                  <ShoppingBag size={21} aria-hidden="true" />
                  {cartCount > 0 && <span className="count-dot">{cartCount}</span>}
                </span>
                <span className="bag-copy">
                  <small>Your bag</small>
                  <strong>{cartCount === 0 ? 'Empty' : `${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}</strong>
                </span>
              </button>
            </div>
          </div>

          <form className="mobile-search container" onSubmit={submit} role="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the pantry…"
              aria-label="Search products"
            />
            <button type="submit" aria-label="Search"><Search size={18} /></button>
          </form>
        </div>

        <nav className="nav-bar" aria-label="Main navigation">
          <div className="container nav-inner">
            <div className="nav-links">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`nav-link ${link.active ? 'is-active' : ''} ${link.accent ? 'is-accent' : ''}`}
                  aria-current={link.active ? 'page' : undefined}
                >
                  {link.label}
                </a>
              ))}
              <div className={`nav-dd ${catOpen ? 'is-open' : ''}`} ref={ddRef}>
                <button
                  type="button"
                  className="nav-link nav-dd-btn"
                  aria-expanded={catOpen}
                  aria-haspopup="true"
                  onClick={() => setCatOpen((value) => !value)}
                >
                  Categories <ChevronDown size={15} aria-hidden="true" />
                </button>
                <div className="nav-dd-panel">
                  <div className="nav-dd-head">
                    <span className="eyebrow">Shop by category</span>
                    <a href="#/shop" onClick={() => setCatOpen(false)}>View all</a>
                  </div>
                  <div className="nav-dd-grid">
                    {CATEGORIES.map((category) => (
                      <a key={category.id} href={`#/shop?category=${category.id}`} className="nav-dd-item" onClick={() => setCatOpen(false)}>
                        <span className="nav-dd-thumb" style={{ backgroundColor: category.tint }}>
                          <img src={category.image} alt="" width="56" height="56" />
                        </span>
                        <span className="nav-dd-copy">
                          <strong>{category.name}</strong>
                          <small>{category.blurb}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <a href="#/about" className={`nav-link ${route.path === '/about' ? 'is-active' : ''}`} aria-current={route.path === '/about' ? 'page' : undefined}>Our Story</a>
              <a href="#/help" className={`nav-link ${route.path === '/help' ? 'is-active' : ''}`} aria-current={route.path === '/help' ? 'page' : undefined}>Help</a>
            </div>
            <a className="nav-hotline" href="#/help">
              <Phone size={14} aria-hidden="true" /> Need help? <strong>09642-000 000</strong>
            </a>
          </div>
        </nav>

        {menuOpen && createPortal(
          <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="mobile-menu-head container">
              <Brand onClick={() => setMenuOpen(false)} />
              <button type="button" className="icon-btn" ref={menuCloseRef} onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <div className="mobile-menu-body container">
              <form className="mobile-menu-search" onSubmit={submit} role="search">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search honey, ghee, dates…"
                  aria-label="Search products"
                />
                <button type="submit" className="search-submit">Search</button>
              </form>

              <nav className="mobile-nav" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className={link.active ? 'is-active' : ''} aria-current={link.active ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                    {link.label} <ChevronRight size={18} aria-hidden="true" />
                  </a>
                ))}
                <a href="#/about" onClick={() => setMenuOpen(false)}>Our Story <ChevronRight size={18} aria-hidden="true" /></a>
                <a href="#/help" onClick={() => setMenuOpen(false)}>Help &amp; FAQs <ChevronRight size={18} aria-hidden="true" /></a>
              </nav>

              <div className="mobile-cats">
                <span className="eyebrow">Shop by category</span>
                <div className="mobile-cat-grid">
                  {CATEGORIES.map((category) => (
                    <a key={category.id} href={`#/shop?category=${category.id}`} onClick={() => setMenuOpen(false)}>
                      <span style={{ backgroundColor: category.tint }}>
                        <img src={category.image} alt="" width="64" height="64" />
                      </span>
                      {category.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="mobile-menu-foot">
                <p>Need a hand? Call our demo hotline at <strong>09642-000 000</strong>.</p>
                <p>Free delivery on orders of {formatPrice(FREE_DELIVERY_THRESHOLD)} or more.</p>
              </div>
            </div>
          </div>,
          document.body,
        )}
      </header>
    </>
  );
}
