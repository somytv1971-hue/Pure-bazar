import {
  ArrowRight, ChevronDown, ChevronRight, Leaf, Mail, MapPin, PackageCheck,
  Phone, ShieldCheck, Sprout, Truck,
} from 'lucide-react';
import { DELIVERY_ZONES, FAQS, FREE_DELIVERY_THRESHOLD } from '../data.js';
import { formatPrice } from '../utils.js';

export function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" /><span>Our story</span>
            </nav>
            <span className="eyebrow">Our story</span>
            <h1>Food we would serve our own family.</h1>
            <p>Shuddho Bazar is a small team in Dhaka with one big belief: everyday food should be honest, safe and full of flavour.</p>
          </div>
          <div className="shop-hero-note">
            <span className="shop-hero-icon"><Leaf size={19} aria-hidden="true" /></span>
            <div><strong>Since our first jar</strong><span>One simple promise: no shortcuts.</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-copy">
            <span className="eyebrow">How it started</span>
            <h2>One question, many dusty roads.</h2>
            <p>
              It started in a Dhaka kitchen with a jar of honey that tasted more like sugar syrup than flowers.
              We wondered: where can a family buy food they can actually trust? The answer took us out of the city.
            </p>
            <p>
              We travelled to honey collectors in the Sundarbans, ghee makers in Bogura, mustard growers in Rajbari
              and small rice farmers in Dinajpur. We tasted, asked questions and slowly built a short list of makers
              whose work we could stand behind.
            </p>
            <p>
              Today Shuddho Bazar brings that short list to your door: small-batch, honestly labelled and packed
              close to the source. We are still small, still curious and still visiting farms every season.
            </p>
            <blockquote className="about-quote">
              “If we would not feed it to our own family, it does not go into a Shuddho jar.”
            </blockquote>
          </div>
          <div className="about-art">
            <div className="about-art-frame">
              <img src="/images/hero-pantry.svg" alt="A still life of honey, ghee, mustard oil, jaggery and dates" width="900" height="1120" loading="lazy" />
            </div>
            <div className="about-art-card">
              <strong>22</strong>
              <span>farming families we buy from directly, and counting.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">What we stand for</span>
              <h2>Three promises on every pack.</h2>
            </div>
          </div>
          <div className="values-grid">
            <article className="value-card">
              <span className="value-card-icon"><Sprout size={23} aria-hidden="true" /></span>
              <h3>Sourced close to home</h3>
              <p>We buy in small lots directly from growers and makers across Bangladesh, and pay them fairly and on time.</p>
            </article>
            <article className="value-card">
              <span className="value-card-icon"><ShieldCheck size={23} aria-hidden="true" /></span>
              <h3>Checked, never guessed</h3>
              <p>Every batch is tasted, weighed and checked before it is packed. If it does not pass, it does not ship.</p>
            </article>
            <article className="value-card">
              <span className="value-card-icon"><PackageCheck size={23} aria-hidden="true" /></span>
              <h3>Packed fresh, sealed tight</h3>
              <p>Glass jars, food-grade pouches and sturdy cartons keep your food safe from source to doorstep.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-cta">
          <div>
            <span className="eyebrow eyebrow-light">Come say hello</span>
            <h2>Ready to stock your pantry?</h2>
            <p>Browse the full range, or call our demo hotline at 09642-000 000. We are happy to help you choose.</p>
          </div>
          <div className="about-cta-actions">
            <a className="btn btn-cream" href="#/shop">Shop the pantry <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="btn btn-outline-light" href="#/help">Visit help centre</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function HelpPage() {
  return (
    <div className="help-page">
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" /><span>Help &amp; FAQs</span>
            </nav>
            <span className="eyebrow">Help centre</span>
            <h1>We’re here to help.</h1>
            <p>Answers about ordering, delivery and returns — plus a few tips for keeping your pantry fresh.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container help-layout">
          <div className="help-main">
            <div className="section-head">
              <div>
                <span className="eyebrow">Quick answers</span>
                <h2>Frequently asked questions</h2>
              </div>
            </div>
            <div className="faq-list">
              {FAQS.map((faq, index) => (
                <details className="faq-item" key={faq.q} open={index === 0}>
                  <summary>
                    <span>{faq.q}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="help-aside">
            <div className="help-card help-contact">
              <h2>Talk to a human</h2>
              <ul>
                <li><span><Phone size={17} aria-hidden="true" /></span><div><small>Demo hotline</small><strong>09642-000 000</strong><em>Daily, 9 am – 9 pm</em></div></li>
                <li><span><Mail size={17} aria-hidden="true" /></span><div><small>Email</small><strong>hello@shuddhobazar.example</strong><em>We reply within one working day</em></div></li>
                <li><span><MapPin size={17} aria-hidden="true" /></span><div><small>Packing hub</small><strong>Rampura, Dhaka</strong><em>Bangladesh</em></div></li>
              </ul>
            </div>

            <div className="help-card">
              <h2>Delivery charges</h2>
              <table className="fee-table">
                <thead><tr><th>Area</th><th>Time</th><th>Fee</th></tr></thead>
                <tbody>
                  {DELIVERY_ZONES.map((zone) => (
                    <tr key={zone.id}>
                      <td>{zone.label}</td>
                      <td>{zone.eta}</td>
                      <td>{formatPrice(zone.fee)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="fee-note"><Truck size={15} aria-hidden="true" /> Free delivery on orders of {formatPrice(FREE_DELIVERY_THRESHOLD)} or more, anywhere in Bangladesh.</p>
            </div>

            <div className="help-card help-demo-note">
              <p>This is a demo storefront. The hotline, inbox and delivery table are shown for display only.</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
