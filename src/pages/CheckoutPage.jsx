import { useEffect, useState } from 'react';
import {
  ArrowRight, Banknote, Check, ChevronRight, CreditCard, Info, Lock,
  Minus, Plus, ShieldCheck, Smartphone, Trash2, Truck,
} from 'lucide-react';
import { DELIVERY_ZONES, DISTRICTS, FREE_DELIVERY_THRESHOLD } from '../data.js';
import { deliveryFeeFor, formatPrice, orderEta, readStorage, writeStorage, zoneById } from '../utils.js';

const PAYMENTS = [
  { id: 'cod', label: 'Cash on delivery', note: 'Pay in cash when your order arrives.', icon: Banknote },
  { id: 'bkash', label: 'bKash', note: 'Payment request after confirmation.', icon: Smartphone },
  { id: 'nagad', label: 'Nagad', note: 'Payment request after confirmation.', icon: Smartphone },
  { id: 'card', label: 'Card', note: 'Visa or Mastercard — demo only.', icon: CreditCard },
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  district: '',
  area: 'dhaka',
  address: '',
  note: '',
  payment: 'cod',
};

const DRAFT_KEY = 'shuddho_checkout_draft_v1';

function loadDraft() {
  const stored = readStorage(DRAFT_KEY, null);
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return INITIAL_FORM;
  const draft = { ...INITIAL_FORM };
  Object.keys(INITIAL_FORM).forEach((key) => {
    if (typeof stored[key] === 'string') draft[key] = stored[key];
  });
  if (!DELIVERY_ZONES.some((zone) => zone.id === draft.area)) draft.area = INITIAL_FORM.area;
  if (!PAYMENTS.some((method) => method.id === draft.payment)) draft.payment = INITIAL_FORM.payment;
  return draft;
}

export default function CheckoutPage({ items, subtotal, onUpdateQty, onPlaceOrder, navigate }) {
  const [form, setForm] = useState(loadDraft);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    writeStorage(DRAFT_KEY, form);
  }, [form]);

  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = deliveryFeeFor(subtotal, form.area);
  const total = subtotal + deliveryFee;
  const zone = zoneById(form.area);
  const count = items.reduce((sum, item) => sum + item.qty, 0);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validate = () => {
    const next = {};
    const phoneDigits = form.phone.replace(/[\s-]/g, '').replace(/^\+88/, '');
    if (form.fullName.trim().length < 3) next.fullName = 'Please enter your full name.';
    if (!/^01[3-9]\d{8}$/.test(phoneDigits)) next.phone = 'Enter a valid 11-digit mobile number, e.g. 01712345678.';
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address, or leave this blank.';
    if (!form.district) next.district = 'Please select your district.';
    if (!DELIVERY_ZONES.some((entry) => entry.id === form.area)) next.area = 'Please select a delivery area.';
    if (form.address.trim().length < 10) next.address = 'Please add your house, road, area and a nearby landmark.';
    if (!PAYMENTS.some((method) => method.id === form.payment)) next.payment = 'Please choose a payment method.';
    return { next, phoneDigits };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { next, phoneDigits } = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      const firstField = ['fullName', 'phone', 'email', 'district', 'area', 'address'].find((key) => next[key]);
      setTimeout(() => {
        if (firstField) document.getElementById(firstField)?.focus();
        else document.querySelector('input[name="payment"]')?.focus();
      }, 0);
      return;
    }

    writeStorage(DRAFT_KEY, {});
    const order = {
      id: `SB-${String(Date.now()).slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      items: items.map(({ product, qty }) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        qty,
        image: product.image,
      })),
      subtotal,
      deliveryFee,
      total,
      payment: form.payment,
      eta: orderEta(items.map((item) => ({ id: item.product.id })), zone.id),
      customer: {
        fullName: form.fullName.trim(),
        phone: phoneDigits,
        email: form.email.trim(),
        district: form.district,
        area: zone.id,
        areaLabel: zone.label,
        address: form.address.trim(),
        note: form.note.trim(),
      },
    };
    onPlaceOrder(order);
    navigate(`/order/${order.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <section className="empty-page container">
          <span className="eyebrow">Checkout</span>
          <h1 className="page-title">Your bag is empty.</h1>
          <p className="page-lead">Add a few pantry favourites before heading to checkout.</p>
          <a className="btn btn-primary" href="#/shop">Browse the pantry <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <section className="page-hero page-hero-compact">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" /><span>Checkout</span>
            </nav>
            <span className="eyebrow">Secure checkout</span>
            <h1>Almost there.</h1>
            <p>Tell us where to send your pantry picks. It takes less than a minute.</p>
          </div>
          <ol className="checkout-steps" aria-label="Checkout progress">
            <li className="is-done"><Check size={13} aria-hidden="true" /> Bag</li>
            <li className="is-current">2 · Details</li>
            <li>3 · Confirmed</li>
          </ol>
        </div>
      </section>

      <section className="section checkout-section">
        <div className="container">
          <div className="demo-banner">
            <Info size={17} aria-hidden="true" />
            <p><strong>Demo checkout:</strong> this storefront has no payment server. Your order is saved in this browser only, no payment is taken and no delivery is scheduled.</p>
          </div>

          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              <section className="form-card">
                <div className="form-card-head">
                  <span className="step-num">1</span>
                  <div><h2>Contact details</h2><p>We will call or message you about this order.</p></div>
                </div>
                <div className="form-grid">
                  <div className={`field ${errors.fullName ? 'has-error' : ''}`}>
                    <label htmlFor="fullName">Full name <span aria-hidden="true">*</span></label>
                    <input
                      id="fullName" name="fullName" type="text" autoComplete="name" placeholder="e.g. Ayesha Rahman"
                      value={form.fullName} onChange={(event) => setField('fullName', event.target.value)}
                      aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                    />
                    {errors.fullName && <p className="field-error" id="err-fullName">{errors.fullName}</p>}
                  </div>
                  <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                    <label htmlFor="phone">Mobile number <span aria-hidden="true">*</span></label>
                    <input
                      id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01712345678"
                      value={form.phone} onChange={(event) => setField('phone', event.target.value)}
                      aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'err-phone' : undefined}
                    />
                    {errors.phone && <p className="field-error" id="err-phone">{errors.phone}</p>}
                  </div>
                  <div className={`field field-full ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="email">Email <small>optional</small></label>
                    <input
                      id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
                      value={form.email} onChange={(event) => setField('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && <p className="field-error" id="err-email">{errors.email}</p>}
                  </div>
                </div>
              </section>

              <section className="form-card">
                <div className="form-card-head">
                  <span className="step-num">2</span>
                  <div><h2>Delivery address</h2><p>We deliver to all 64 districts of Bangladesh.</p></div>
                </div>
                <div className="form-grid">
                  <div className={`field ${errors.district ? 'has-error' : ''}`}>
                    <label htmlFor="district">District <span aria-hidden="true">*</span></label>
                    <select
                      id="district" name="district" value={form.district}
                      onChange={(event) => setField('district', event.target.value)}
                      aria-invalid={Boolean(errors.district)} aria-describedby={errors.district ? 'err-district' : undefined}
                    >
                      <option value="">Select your district</option>
                      {DISTRICTS.map((district) => <option key={district} value={district}>{district}</option>)}
                    </select>
                    {errors.district && <p className="field-error" id="err-district">{errors.district}</p>}
                  </div>
                  <div className={`field ${errors.area ? 'has-error' : ''}`}>
                    <label htmlFor="area">Delivery area <span aria-hidden="true">*</span></label>
                    <select
                      id="area" name="area" value={form.area}
                      onChange={(event) => setField('area', event.target.value)}
                      aria-invalid={Boolean(errors.area)} aria-describedby={errors.area ? 'err-area' : 'area-hint'}
                    >
                      {DELIVERY_ZONES.map((entry) => (
                        <option key={entry.id} value={entry.id}>
                          {entry.label} · {freeDelivery ? 'Free' : formatPrice(entry.fee)}
                        </option>
                      ))}
                    </select>
                    {errors.area ? (
                      <p className="field-error" id="err-area">{errors.area}</p>
                    ) : (
                      <p className="field-hint" id="area-hint">Estimated delivery: {zone.eta}. Free over {formatPrice(FREE_DELIVERY_THRESHOLD)}.</p>
                    )}
                  </div>
                  <div className={`field field-full ${errors.address ? 'has-error' : ''}`}>
                    <label htmlFor="address">Full address <span aria-hidden="true">*</span></label>
                    <textarea
                      id="address" name="address" rows="3" autoComplete="street-address"
                      placeholder="House / flat, road, area, nearby landmark"
                      value={form.address} onChange={(event) => setField('address', event.target.value)}
                      aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? 'err-address' : undefined}
                    />
                    {errors.address && <p className="field-error" id="err-address">{errors.address}</p>}
                  </div>
                  <div className="field field-full">
                    <label htmlFor="note">Delivery note <small>optional</small></label>
                    <textarea
                      id="note" name="note" rows="2" placeholder="e.g. Call before delivery, or leave with the guard"
                      value={form.note} onChange={(event) => setField('note', event.target.value)}
                    />
                  </div>
                </div>
              </section>

              <section className="form-card">
                <div className="form-card-head">
                  <span className="step-num">3</span>
                  <div><h2>Payment method</h2><p>Choose how you would like to pay.</p></div>
                </div>
                <div className="payment-grid" role="radiogroup" aria-label="Payment method">
                  {PAYMENTS.map((method) => {
                    const Icon = method.icon;
                    const selected = form.payment === method.id;
                    return (
                      <label key={method.id} className={`payment-option ${selected ? 'is-selected' : ''}`}>
                        <input
                          type="radio" name="payment" value={method.id} checked={selected}
                          onChange={() => setField('payment', method.id)} className="sr-only"
                        />
                        <span className="payment-icon"><Icon size={19} aria-hidden="true" /></span>
                        <span className="payment-copy"><strong>{method.label}</strong><small>{method.note}</small></span>
                        <span className="radio-mark" aria-hidden="true" />
                      </label>
                    );
                  })}
                </div>
                {errors.payment && <p className="field-error">{errors.payment}</p>}
                <p className="payment-foot"><Lock size={14} aria-hidden="true" /> Demo checkout — no real payment is collected.</p>
              </section>

              <button type="submit" className="btn btn-primary btn-lg btn-block place-order-btn">
                Place order · {formatPrice(total)} <ArrowRight size={18} aria-hidden="true" />
              </button>
              <p className="form-secure"><ShieldCheck size={15} aria-hidden="true" /> Your details stay in this browser. Nothing is sent to a server.</p>
            </form>

            <aside className="checkout-summary" aria-label="Order summary">
              <div className="summary-head">
                <h2>Order summary</h2>
                <span>{count} {count === 1 ? 'item' : 'items'}</span>
              </div>
              <ul className="summary-list">
                {items.map(({ product, qty }) => (
                  <li key={product.id} className="summary-item">
                    <a className="summary-thumb" href={`#/product/${product.id}`} aria-label={`View ${product.name}`}>
                      <img src={product.image} alt="" width="96" height="96" />
                    </a>
                    <div className="summary-info">
                      <a href={`#/product/${product.id}`}>{product.name}</a>
                      <span>{formatPrice(product.price)} each</span>
                      <div className="qty-stepper qty-xs">
                        <button type="button" onClick={() => onUpdateQty(product.id, qty - 1)} aria-label={`Decrease quantity of ${product.name}`}>
                          <Minus size={12} />
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => onUpdateQty(product.id, qty + 1)} aria-label={`Increase quantity of ${product.name}`} disabled={qty >= product.stock}>
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                    <div className="summary-line-end">
                      <strong>{formatPrice(product.price * qty)}</strong>
                      <button type="button" className="summary-remove" onClick={() => onUpdateQty(product.id, 0)} aria-label={`Remove ${product.name} from bag`}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {!freeDelivery && (
                <div className="summary-progress">
                  <Truck size={15} aria-hidden="true" />
                  <span>Add <strong>{formatPrice(FREE_DELIVERY_THRESHOLD - subtotal)}</strong> more for free delivery.</span>
                </div>
              )}

              <div className="summary-totals">
                <div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div>
                  <span>Delivery · {zone.label}</span>
                  <span>{deliveryFee === 0 ? <><s>{formatPrice(zone.fee)}</s> Free</> : formatPrice(deliveryFee)}</span>
                </div>
                <div className="summary-total"><strong>Total</strong><strong>{formatPrice(total)}</strong></div>
              </div>
              <p className="summary-eta"><Truck size={15} aria-hidden="true" /> Estimated delivery: <strong>{zone.eta}</strong></p>
              <button type="button" className="btn btn-outline btn-block" onClick={() => navigate('/shop')}>
                Add more items
              </button>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
