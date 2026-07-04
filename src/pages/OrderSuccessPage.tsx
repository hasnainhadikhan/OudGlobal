import { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { orderApi, type ApiOrder } from '../lib/api';
import { formatPrice } from '../lib/products';

export default function OrderSuccessPage() {
  const { id } = useParams();
  const location = useLocation();
  const passed = (location.state as { order?: ApiOrder } | null)?.order;

  const [order, setOrder] = useState<ApiOrder | null>(passed || null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (order || !id) return;
    orderApi
      .getById(id)
      .then((res) => setOrder(res.order))
      .catch((err) => setError(err instanceof Error ? err.message : 'Order not found'));
  }, [id, order]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <CheckCircle size={56} className="mx-auto text-green-600 mb-6" strokeWidth={1.5} />
      <h1 className="font-display text-4xl font-normal uppercase mb-3">Thank You!</h1>
      <p className="text-sm text-muted mb-2">Your order has been placed successfully.</p>
      {id && <p className="text-xs text-muted mb-10">Order reference: {id}</p>}

      {error && <p className="text-sm text-red-600 mb-6">{error}</p>}

      {order && (
        <div className="bg-cream p-8 text-left mb-10">
          <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mb-5">Order Summary</h2>
          <div className="divide-y divide-black/10 mb-5">
            {order.orderItems.map((item, i) => (
              <div key={i} className="flex justify-between py-3 text-sm">
                <span>
                  {item.name}
                  {item.size ? ` · ${item.size}` : ''} × {item.qty}
                </span>
                <span className="font-semibold">{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Shipping</span>
              <span>{order.shippingPrice === 0 ? 'Free' : formatPrice(order.shippingPrice)}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-black/15 pt-3 mt-2">
              <span>Total</span>
              <span>{formatPrice(order.totalPrice)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted pt-2">
              <span>Payment</span>
              <span>{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-xs text-muted">
              <span>Status</span>
              <span>{order.orderStatus}</span>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/account"
          className="bg-black text-white text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-[color:var(--gold)] hover:text-black transition-colors"
        >
          View My Orders
        </Link>
        <Link
          to="/collections"
          className="border border-black text-black text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-black hover:text-white transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
