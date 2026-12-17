import {
  ArrowRight, ArrowUpRight, Banknote, Leaf, PackageCheck, Quote, RotateCcw,
  ShieldCheck, Sparkles, Sprout, Star, Truck,
} from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORIES, FREE_DELIVERY_THRESHOLD, MIN_DELIVERY_FEE, PRODUCTS } from '../data.js';
import { formatPrice, productById } from '../utils.js';

const TESTIMONIALS = [
  {
    quote: 'The honey tastes like the Sundarbans — floral, thick and not overly sweet. My children finished the first jar in two weeks. Delivery reached Mirpur the next morning.',
    name: 'Nusrat Jahan',
    place: 'Dhanmondi, Dhaka',
    initials: 'NJ',
    tone: 'amber',
  },
  {
    quote: 'I ordered the ghee for my mother and ended up keeping it for myself. It smells like the ghee my nanu used to make. The packaging was neat and nothing leaked.',
    name: 'Rafiul Islam',
    place: 'Mirpur, Dhaka',
    initials: 'RI',
    tone: 'sage',
  },
  {
    quote: 'Ordered the gur combo as a gift for my in-laws in Chattogram. They called me the same evening to say the patali was perfect. Smooth from cart to doorstep.',
    name: 'Farhana Akter',
    place: 'Khulshi, Chattogram',
    initials: 'FA',
    tone: 'clay',
  },
];

function Stars({ size = 14 }) {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} fill="currentColor" />)}
    </span>
  );
}

export default function HomePage({ onAddToCart, wishlist, onToggleWishlist }) {
  const topSelling = [...PRODUCTS]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.sold - a.sold)
    .slice(0, 8);
  const categories = CATEGORIES.map((category) => ({
    ...category,
    count: PRODUCTS.filter((product) => product.category === category.id).length,
  }));
  const heroProduct = productById('sundarban-honey');
  const combo = productById('honey-patali-combo');
  const tea = productById('sylhet-tea');

  return (
    <>
      <section className="hero">
        <div className="hero-blob hero-blob-one" aria-hidden="true" />
        <div className="hero-blob hero-blob-two" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-pill"><Leaf size={14} aria-hidden="true" /> From the soil of Bangladesh</span>
            <h1>Pure food, <em>straight from home.</em></h1>
            <p className="hero-lead">
              Handpicked honey, slow-made ghee, winter gur and everyday pantry staples — sourced from
              farmers we know, packed fresh and delivered safely to your door.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary btn-lg" href="#/shop">Shop bestsellers <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="btn btn-outline btn-lg" href="#/shop?category=combos">Explore combos</a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span className="av av-1">N</span><span className="av av-2">R</span><span className="av av-3">F</span><span className="av av-4">+</span>
              </div>
              <div>
                <div className="hero-rating"><Stars /> <strong>4.9</strong> <span>from 1,100+ reviews</span></div>
                <p>Trusted in 12,000+ Bangladeshi kitchens</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-frame">
              <img
                src="/images/hero-pantry.svg"
                alt="A still life of honey, ghee, mustard oil, jaggery and dates on a warm cream backdrop"
                width="900"
                height="1120"
              />
            </div>
            <div className="hero-seal" aria-hidden="true">
              <Leaf size={16} />
              <span>100%</span>
              <small>natural</small>
            </div>
            <a className="hero-float hero-float-top" href={`#/product/${heroProduct.id}`}>
              <span className="float-thumb"><img src={heroProduct.image} alt="" width="96" height="96" /></span>
              <span className="float-copy">
                <small>Most loved this week</small>
                <strong>{heroProduct.name}</strong>
                <span className="float-price">{formatPrice(heroProduct.price)} <s>{formatPrice(heroProduct.oldPrice)}</s></span>
              </span>
            </a>
            <div className="hero-float hero-float-bottom">
              <span className="float-icon"><Truck size={19} aria-hidden="true" /></span>
              <span className="float-copy">
                <strong>Free delivery</strong>
                <small>on orders over {formatPrice(FREE_DELIVERY_THRESHOLD)}</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Why shop with Shuddho Bazar">
        <div className="container trust-grid">
          <div className="trust-item">
            <span className="trust-icon"><Leaf size={21} aria-hidden="true" /></span>
            <div><strong>100% natural</strong><span>No artificial colour or filler</span></div>
          </div>
          <div className="trust-item">
            <span className="trust-icon"><Truck size={21} aria-hidden="true" /></span>
            <div><strong>Free delivery from {formatPrice(FREE_DELIVERY_THRESHOLD)}</strong><span>Otherwise from just {formatPrice(MIN_DELIVERY_FEE)}</span></div>
          </div>
          <div className="trust-item">
            <span className="trust-icon"><Banknote size={21} aria-hidden="true" /></span>
            <div><strong>Cash on delivery</strong><span>bKash, Nagad and card too</span></div>
          </div>
          <div className="trust-item">
            <span className="trust-icon"><RotateCcw size={21} aria-hidden="true" /></span>
            <div><strong>7-day easy returns</strong><span>Damaged? We will fix it</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Browse the pantry</span>
              <h2>Shop by category</h2>
            </div>
            <a className="text-link" href="#/shop">View all products <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`#/shop?category=${category.id}`}
                className="category-card"
                style={{ '--tint': category.tint }}
              >
                <span className="category-top">
                  <span className="category-count">{category.count} {category.count === 1 ? 'item' : 'items'}</span>
                  <span className="category-arrow"><ArrowUpRight size={15} aria-hidden="true" /></span>
                </span>
                <h3>{category.name}</h3>
                <p>{category.blurb}</p>
                <span className="category-art"><img src={category.image} alt="" width="160" height="160" loading="lazy" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Customer favourites</span>
              <h2>Top selling this week</h2>
              <p className="section-lead">The jars and sacks our regulars keep coming back for.</p>
            </div>
            <a className="text-link" href="#/shop">Shop all {PRODUCTS.length} products <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="product-grid cols-4">
            {topSelling.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wished={wishlist.includes(product.id)}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
          <div className="section-foot">
            <a className="btn btn-outline" href="#/shop">Explore the full pantry <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section promos-section">
        <div className="container promo-grid">
          <article className="promo-card promo-combo">
            <div className="promo-copy">
              <span className="eyebrow eyebrow-light"><Sparkles size={14} aria-hidden="true" /> Winter combos</span>
              <h2>Sweeten the season with slow-made gur.</h2>
              <p>Raw Sundarban honey and winter patali gur, tucked into a reusable cane hamper. A gift that feels like home.</p>
              <div className="promo-price">
                <strong>{formatPrice(combo.price)}</strong>
                <s>{formatPrice(combo.oldPrice)}</s>
                <span>Save {formatPrice(combo.oldPrice - combo.price)}</span>
              </div>
              <a className="btn btn-cream" href={`#/product/${combo.id}`}>Shop the combo <ArrowRight size={17} aria-hidden="true" /></a>
              <small className="promo-note">Small winter batch · pre-order now</small>
            </div>
            <div className="promo-art">
              <img src={combo.image} alt="Honey and patali gur gift hamper in a cane basket" width="800" height="800" loading="lazy" />
            </div>
          </article>

          <article className="promo-card promo-tea">
            <div className="promo-copy">
              <span className="eyebrow">New arrival</span>
              <h2>Sylhet in a cup.</h2>
              <p>Malty black tea from Sreemangal. Strong enough for the morning adda, smooth enough for a second cup.</p>
              <a className="promo-link" href={`#/product/${tea.id}`}>
                Try it for {formatPrice(tea.price)} <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <img className="promo-tea-art" src={tea.image} alt="Sylhet black tea caddy with a cup of tea" width="800" height="800" loading="lazy" />
          </article>
        </div>
      </section>

      <section className="section story-section" id="story">
        <div className="container story-grid">
          <div className="story-art">
            <div className="story-art-main">
              <img src="/images/mustard-oil.svg" alt="A bottle of cold-pressed deshi mustard oil with mustard seeds" width="800" height="800" loading="lazy" />
            </div>
            <div className="story-art-small">
              <img src="/images/sundarban-honey.svg" alt="A jar of raw Sundarban honey with a wooden dipper" width="800" height="800" loading="lazy" />
            </div>
            <div className="story-stat">
              <strong>22</strong>
              <span>farming families we buy from directly</span>
            </div>
          </div>
          <div className="story-copy">
            <span className="eyebrow">Our promise</span>
            <h2>From trusted farms to your dining table.</h2>
            <p>
              Shuddho Bazar began with a simple question: why is honest food so hard to find? We started
              visiting growers and small makers across Bangladesh — honey collectors in the Sundarbans,
              ghee makers in Bogura, mustard farmers in Rajbari — and brought their best work together in one place.
            </p>
            <p>
              We buy in small lots, check every batch and pack it close to the source. No long warehousing,
              no mystery middlemen, no shortcuts.
            </p>
            <ul className="value-list">
              <li>
                <span className="value-icon"><Sprout size={19} aria-hidden="true" /></span>
                <div><strong>Sourced close to home</strong><span>Direct relationships with growers and small makers.</span></div>
              </li>
              <li>
                <span className="value-icon"><ShieldCheck size={19} aria-hidden="true" /></span>
                <div><strong>Checked for purity</strong><span>Every batch is tasted, weighed and verified before packing.</span></div>
              </li>
              <li>
                <span className="value-icon"><PackageCheck size={19} aria-hidden="true" /></span>
                <div><strong>Packed fresh, sealed tight</strong><span>Glass, food-grade pouches and sturdy boxes for safe arrival.</span></div>
              </li>
            </ul>
            <a className="btn btn-primary" href="#/about">Read our story <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section section-cream testimonials-section">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">From our customers</span>
              <h2>Kind words from kitchen tables</h2>
            </div>
          </div>
          <div className="testimonial-grid">
            {TESTIMONIALS.map((testimonial, index) => (
              <figure className={`testimonial-card ${index === 1 ? 'is-featured' : ''}`} key={testimonial.name}>
                <Quote size={34} className="quote-mark" aria-hidden="true" />
                <div className="testimonial-stars"><Stars size={15} /></div>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <span className={`testimonial-avatar tone-${testimonial.tone}`} aria-hidden="true">{testimonial.initials}</span>
                  <span><strong>{testimonial.name}</strong><small>{testimonial.place}</small></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
