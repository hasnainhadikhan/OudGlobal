import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth-context';
import { orderApi, type ApiOrder } from '../lib/api';
import { formatPrice } from '../lib/products';

export default function AccountPage() {
  const { user, isAuthed, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthed) {
      navigate('/login', { replace: true, state: { from: '/account' } });
    }
  }, [authLoading, isAuthed, navigate]);

  useEffect(() => {
    if (!isAuthed) return;
    orderApi
      .getMyOrders()
      .then((res) => setOrders(res.orders))
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load orders'))
      .finally(() => setLoadingOrders(false));
  }, [isAuthed]);

  function handleLogout() {
    logout();
    navigate('/');
  }

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="font-display text-4xl font-normal uppercase mb-2">My Account</h1>
          <p className="text-sm text-muted">
            {user.name} · {user.email}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="border border-black text-black text-[11px] uppercase tracking-[0.2em] px-5 py-2.5 hover:bg-black hover:text-white transition-colors"
        >
          Log Out
        </button>
      </div>

      <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mb-6">Order History</h2>

      {error && <p className="text-sm text-red-600 mb-6">{error}</p>}

      {loadingOrders ? (
        <p className="text-sm text-muted">Loading orders…</p>
      ) : orders.length === 0 ? (
        <div className="bg-cream p-10 text-center">
          <p className="text-sm text-muted mb-6">You haven't placed any orders yet.</p>
          <Link
            to="/collections"
            className="border border-black text-black text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-black hover:text-white transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="border border-black/10 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs text-muted">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-muted">
                    {new Date(order.createdAt).toLocaleDateString('en-PK', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] border border-black/20 px-3 py-1">
                  {order.orderStatus}
                </span>
              </div>
              <div className="divide-y divide-black/10">
                {order.orderItems.map((item, i) => (
                  <div key={i} className="flex justify-between py-2 text-sm">
                    <span>
                      {item.name}
                      {item.size ? ` · ${item.size}` : ''} × {item.qty}
                    </span>
                    <span className="font-semibold">{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-sm border-t border-black/15 mt-3 pt-3">
                <span>Total</span>
                <span>{formatPrice(order.totalPrice)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
