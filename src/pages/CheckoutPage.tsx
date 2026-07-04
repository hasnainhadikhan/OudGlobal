import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../lib/shop-context';
import { useAuth } from '../lib/auth-context';
import { formatPrice } from '../lib/products';
import { orderApi } from '../lib/api';

const SHIPPING_THRESHOLD = 15000;
const SHIPPING_COST = 800;

const inputCls =
  'w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-black transition-colors';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useShop();
  const { user, isAuthed, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const shipping = cartTotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = cartTotal + shipping;

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    province: '',
    postalCode: '',
    country: 'Pakistan',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Redirect to login if not authenticated (once auth has resolved)
  useEffect(() => {
    if (!authLoading && !isAuthed) {
      navigate('/login', { replace: true, state: { from: '/checkout' } });
    }
  }, [authLoading, isAuthed, navigate]);

  // Prefill from saved profile
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        phone: prev.phone || user.phone || '',
        street: prev.street || user.address?.street || '',
        city: prev.city || user.address?.city || '',
        country: user.address?.country || prev.country,
      }));
    }
  }, [user]);

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your bag is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await orderApi.create({
        orderItems: cart.map((i) => ({
          product: i.product.slug, // backend resolves slug → product
          qty: i.qty,
          size: i.size,
        })),
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          street: form.street,
          city: form.city,
          province: form.province || undefined,
          postalCode: form.postalCode || undefined,
          country: form.country,
        },
        paymentMethod,
        notes: notes || undefined,
      });
      clearCart();
      navigate(`/order-success/${res.order._id}`, { state: { order: res.order } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place order');
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-display text-4xl font-normal uppercase mb-4">Checkout</h1>
        <p className="text-sm text-muted mb-8">Your bag is empty.</p>
        <Link
          to="/collections"
          className="border border-black text-black text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-black hover:text-white transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl font-normal uppercase mb-10">Checkout</h1>

      {error && (
        <p className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 mb-6">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
        {/* Shipping details */}
        <div>
          <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mb-6">Shipping Details</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Full Name</label>
              <input required value={form.fullName} onChange={update('fullName')} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Phone</label>
              <input required value={form.phone} onChange={update('phone')} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">City</label>
              <input required value={form.city} onChange={update('city')} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Street Address</label>
              <input required value={form.street} onChange={update('street')} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Province (optional)</label>
              <input value={form.province} onChange={update('province')} className={inputCls} />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Postal Code (optional)</label>
              <input value={form.postalCode} onChange={update('postalCode')} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Country</label>
              <input required value={form.country} onChange={update('country')} className={inputCls} />
            </div>
          </div>

          <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mt-10 mb-4">Payment Method</h2>
          <div className="space-y-2">
            {['Cash on Delivery', 'Bank Transfer', 'Card'].map((method) => (
              <label key={method} className="flex items-center gap-3 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                {method}
              </label>
            ))}
          </div>

          <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mt-10 mb-4">Order Notes (optional)</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className={inputCls}
            placeholder="Any special delivery instructions…"
          />
        </div>

        {/* Order summary */}
        <div className="bg-cream p-8">
          <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mb-6">Your Order</h2>
          <div className="divide-y divide-black/10 mb-5">
            {cart.map((item) => (
              <div key={`${item.product.slug}-${item.size}`} className="flex gap-3 py-3">
                <img src={item.product.image} alt={item.product.name} className="w-14 h-14 object-cover shrink-0" />
                <div className="flex-1 min-w-0 text-xs">
                  <p className="font-semibold truncate">{item.product.name}</p>
                  {item.size && <p className="text-black/50">Size: {item.size}</p>}
                  <p className="text-black/50">Qty: {item.qty}</p>
                </div>
                <p className="text-xs font-semibold whitespace-nowrap">
                  {formatPrice(item.product.price * item.qty)}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-black/50">Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-black/50">Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
          </div>
          <div className="border-t border-black/15 mt-5 pt-5 flex justify-between font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-6 bg-black text-white text-[11px] uppercase tracking-[0.3em] py-4 hover:bg-[color:var(--gold)] hover:text-black transition-colors disabled:opacity-50"
          >
            {submitting ? 'Placing Order…' : 'Place Order'}
          </button>
          <Link
            to="/cart"
            className="block text-center mt-4 text-xs uppercase tracking-widest text-black/50 hover:text-black transition-colors"
          >
            Back to Bag
          </Link>
        </div>
      </form>
    </div>
  );
}
