import { ChevronRight, Leaf, Search, X } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORIES, PRODUCTS } from '../data.js';
import { categoryById } from '../utils.js';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'newest', label: 'Newest first' },
];

export default function ShopPage({ route, navigate, onAddToCart, wishlist, onToggleWishlist }) {
  const categoryParam = route.query.category || '';
  const selectedCategory = CATEGORIES.some((category) => category.id === categoryParam) ? categoryParam : 'all';
  const offerOnly = route.query.offer === '1';
  const search = (route.query.q || '').trim();
  const sort = SORT_OPTIONS.some((option) => option.value === route.query.sort) ? route.query.sort : 'featured';
  const activeCategory = categoryById(selectedCategory);

  const updateQuery = (patch) => {
    const params = new URLSearchParams();
    Object.entries({ ...route.query, ...patch }).forEach(([key, value]) => {
      if (value !== '' && value !== null && value !== undefined) params.set(key, String(value));
    });
    const queryString = params.toString();
    navigate(`/shop${queryString ? `?${queryString}` : ''}`);
  };

  const clearAll = () => navigate('/shop');

  const tokens = search.toLowerCase().split(/\s+/).filter(Boolean);
  let results = PRODUCTS.filter((product) => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
    if (offerOnly && !product.oldPrice) return false;
    if (tokens.length > 0) {
      const category = categoryById(product.category);
      const haystack = [product.name, product.tagline, product.description, product.origin, category?.name].join(' ').toLowerCase();
      if (!tokens.every((token) => haystack.includes(token))) return false;
    }
    return true;
  });

  results = [...results].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating || b.reviews - a.reviews;
    if (sort === 'newest') return Number(b.isNew) - Number(a.isNew) || b.sold - a.sold;
    return Number(b.featured) - Number(a.featured) || b.sold - a.sold;
  });

  let heroTitle = 'The pantry';
  let heroText = 'Honest food, thoughtfully sourced from farms and small makers across Bangladesh.';
  let crumb = 'Shop';
  if (selectedCategory !== 'all') {
    heroTitle = activeCategory.name;
    heroText = `${activeCategory.blurb}. Explore our ${activeCategory.name.toLowerCase()} picks, packed fresh for your kitchen.`;
    crumb = activeCategory.name;
  } else if (offerOnly) {
    heroTitle = 'Offer Zone';
    heroText = 'Fresh markdowns on pantry favourites — while stocks last.';
    crumb = 'Offer Zone';
  } else if (search) {
    heroTitle = 'Search results';
    heroText = `Showing pantry matches for “${search}”.`;
    crumb = 'Search';
  }

  const hasFilters = selectedCategory !== 'all' || offerOnly || Boolean(search) || sort !== 'featured';

  return (
    <div className="shop-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" />
              {crumb === 'Shop' ? <span>Shop</span> : <><a href="#/shop">Shop</a><ChevronRight size={13} aria-hidden="true" /><span>{crumb}</span></>}
            </nav>
            <span className="eyebrow">Honest pantry</span>
            <h1>{heroTitle}</h1>
            <p>{heroText}</p>
          </div>
          <div className="shop-hero-note">
            <span className="shop-hero-icon"><Leaf size={19} aria-hidden="true" /></span>
            <div><strong>Freshly packed in Dhaka</strong><span>Small batches, sealed for safe delivery.</span></div>
          </div>
        </div>
      </section>

      <section className="section shop-section">
        <div className="container">
          <div className="category-pills" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`pill ${selectedCategory === 'all' && !offerOnly ? 'is-active' : ''}`}
              aria-pressed={selectedCategory === 'all' && !offerOnly}
              onClick={() => updateQuery({ category: '', offer: '' })}
            >
              All products
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`pill ${selectedCategory === category.id ? 'is-active' : ''}`}
                aria-pressed={selectedCategory === category.id}
                onClick={() => updateQuery({ category: category.id, offer: '' })}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="shop-controls">
            <div className="shop-controls-left">
              <span className="result-count">
                Showing <strong>{results.length}</strong> {results.length === 1 ? 'product' : 'products'}
                {selectedCategory !== 'all' && <> in <strong>{activeCategory.name}</strong></>}
                {offerOnly && <> on offer</>}
              </span>
              {search && (
                <button type="button" className="filter-chip" onClick={() => updateQuery({ q: '' })}>
                  Search: “{search}” <X size={13} aria-hidden="true" />
                </button>
              )}
              {offerOnly && (
                <button type="button" className="filter-chip" onClick={() => updateQuery({ offer: '' })}>
                  On offer <X size={13} aria-hidden="true" />
                </button>
              )}
              {hasFilters && (
                <button type="button" className="clear-filters" onClick={clearAll}>Clear all</button>
              )}
            </div>
            <div className="shop-controls-right">
              <label className={`offer-toggle ${offerOnly ? 'is-on' : ''}`}>
                <input
                  type="checkbox"
                  checked={offerOnly}
                  onChange={(event) => updateQuery({ offer: event.target.checked ? '1' : '' })}
                />
                <span className="switch" aria-hidden="true" />
                On offer only
              </label>
              <label className="sort-control">
                <span>Sort by</span>
                <select
                  value={sort}
                  aria-label="Sort products"
                  onChange={(event) => updateQuery({ sort: event.target.value === 'featured' ? '' : event.target.value })}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {results.length > 0 ? (
            <div className="product-grid cols-4 shop-grid">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished={wishlist.includes(product.id)}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon"><Search size={28} aria-hidden="true" /></span>
              <h2>No jars match that search.</h2>
              <p>
                {search
                  ? `We couldn’t find anything for “${search}”. Try honey, ghee, dates, dal or tea.`
                  : 'Nothing matches these filters right now. Try another category or clear the filters.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={clearAll}>Clear filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
