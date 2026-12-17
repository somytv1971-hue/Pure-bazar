import { ArrowRight, Banknote, Check, ChevronRight, Info, MapPin, Truck } from 'lucide-react';
import { formatPrice } from '../utils.js';

const PAYMENT_LABELS = {
  cod: 'Cash on delivery',
  bkash: 'bKash',
  nagad: 'Nagad',
  card: 'Card',
};

export default function OrderSuccessPage({ orderId, orders }) {
  const order = orders.find((entry) => entry.id === orderId);

  if (!order) {
    return (
      <section className="empty-page container">
        <span className="eyebrow">Order not found</span>
        <h1 className="page-title">We couldn’t find that order.</h1>
        <p className="page-lead">Demo orders are saved only in the browser that placed them. If you cleared your browser data, the order is no longer here.</p>
        <a className="btn btn-primary" href="#/shop">Back to the pantry <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
    );
  }

  const placedOn = new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const firstName = order.customer.fullName.split(' ')[0];
  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0);
  const { customer } = order;

  return (
    <div className="success-page">
      <section className="page-hero page-hero-compact">
        <div className="container page-hero-inner">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a><ChevronRight size={13} aria-hidden="true" /><span>Order confirmed</span>
            </nav>
            <span className="eyebrow">Order confirmed</span>
            <h1>Thank you, {firstName}.</h1>
            <p>Order <strong>{order.id}</strong> was placed on {placedOn}. Here are the details for your records.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container success-layout">
          <div className="success-main">
            <div className="success-card">
              <span className="success-icon"><Check size={32} aria-hidden="true" /></span>
              <h2>Your pantry picks are reserved.</h2>
              <p className="success-lead">
                A confirmation call would normally come to <strong>{customer.phone}</strong> within one working day.
                Keep your order ID handy: <strong>{order.id}</strong>.
              </p>
              <div className="success-meta">
                <div>
                  <span className="success-meta-icon"><Truck size={19} aria-hidden="true" /></span>
                  <small>Estimated delivery</small>
                  <strong>{order.eta}</strong>
                </div>
                <div>
                  <span className="success-meta-icon"><Banknote size={19} aria-hidden="true" /></span>
                  <small>Payment method</small>
                  <strong>{PAYMENT_LABELS[order.payment] || order.payment}</strong>
                </div>
                <div>
                  <span className="success-meta-icon"><MapPin size={19} aria-hidden="true" /></span>
                  <small>Delivering to</small>
                  <strong>{customer.areaLabel}</strong>
                </div>
              </div>
              <div className="success-demo">
                <Info size={17} aria-hidden="true" />
                <p><strong>This is a demo order.</strong> It is saved only in this browser. No payment was taken, no SMS was sent and no delivery will be dispatched.</p>
              </div>
              <div className="success-actions">
                <a className="btn btn-primary" href="#/shop">Continue shopping <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="btn btn-outline" href="#/">Back to home</a>
              </div>
            </div>
          </div>

          <aside className="success-summary" aria-label="Order summary">
            <div className="summary-head">
              <h2>Order summary</h2>
              <span>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
            </div>
            <ul className="success-items">
              {order.items.map((item) => (
                <li key={item.id}>
                  <span className="summary-thumb"><img src={item.image} alt="" width="88" height="88" /></span>
                  <div>
                    <strong>{item.name}</strong>
                    <small>Qty {item.qty} × {formatPrice(item.price)}</small>
                  </div>
                  <span className="success-line-total">{formatPrice(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="summary-totals">
              <div><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              <div><span>Delivery</span><span>{order.deliveryFee === 0 ? 'Free' : formatPrice(order.deliveryFee)}</span></div>
              <div className="summary-total"><strong>Total</strong><strong>{formatPrice(order.total)}</strong></div>
            </div>
            <div className="success-address">
              <h3>Delivery address</h3>
              <p>
                {customer.fullName}<br />
                {customer.address}<br />
                {customer.district} · {customer.areaLabel}<br />
                {customer.phone}
                {customer.email && <><br />{customer.email}</>}
              </p>
              {customer.note && <p className="order-note"><strong>Note:</strong> {customer.note}</p>}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
