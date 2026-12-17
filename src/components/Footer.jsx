import { Mail, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { CATEGORIES } from '../data.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <a href="#/" className="brand brand-light" aria-label="Shuddho Bazar home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <rect width="48" height="48" rx="14" fill="#e9b04a" />
                <path d="M14 33c0-11 7-19 22-20 1 13-6 21-18 21" fill="#24402a" />
                <path d="M13 37c4-8 10-13 18-17" fill="none" stroke="#fff8ea" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M21 28c3 0 5.5-.8 8-2.4" fill="none" stroke="#fff8ea" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">Shuddho</span>
              <span className="brand-sub">Bazar · Pure pantry</span>
            </span>
          </a>
          <p>Pure, honest food from trusted Bangladeshi farms to your dining table. Sourced with care, packed fresh and delivered to your door.</p>
          <ul className="footer-contact">
            <li><MapPin size={16} aria-hidden="true" /> Rampura, Dhaka, Bangladesh</li>
            <li><Phone size={16} aria-hidden="true" /> <a href="tel:+8809642000000">09642-000 000</a> <small>(demo)</small></li>
            <li><Mail size={16} aria-hidden="true" /> <a href="mailto:hello@shuddhobazar.example">hello@shuddhobazar.example</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Shop by category</h3>
          <ul>
            {CATEGORIES.slice(0, 6).map((category) => (
              <li key={category.id}><a href={`#/shop?category=${category.id}`}>{category.name}</a></li>
            ))}
            <li><a href="#/shop" className="footer-more">View all products →</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><a href="#/shop?offer=1">Offer Zone</a></li>
            <li><a href="#/shop?category=combos">Gift combos</a></li>
            <li><a href="#/wishlist">Your wishlist</a></li>
            <li><a href="#/about">Our story</a></li>
            <li><a href="#/help">Help &amp; FAQs</a></li>
          </ul>
        </div>

        <div className="footer-col footer-promise">
          <h3>Our promise</h3>
          <ul className="promise-list">
            <li><ShieldCheck size={18} aria-hidden="true" /><span><strong>Purity checked</strong>Every batch is tasted and verified before packing.</span></li>
            <li><Truck size={18} aria-hidden="true" /><span><strong>Free delivery over ৳2,500</strong>Cash on delivery available across Bangladesh.</span></li>
            <li><RotateCcw size={18} aria-hidden="true" /><span><strong>7-day easy returns</strong>Something not right? Tell us and we will fix it.</span></li>
          </ul>
          <div className="pay-badges" aria-label="Demo payment options">
            <span>COD</span><span>bKash</span><span>Nagad</span><span>Visa</span><span>Mastercard</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Shuddho Bazar. A demo storefront made for pure-food lovers.</p>
          <p>Prices in BDT (৳). No real payments are processed.</p>
        </div>
      </div>
    </footer>
  );
}
