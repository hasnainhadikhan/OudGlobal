import { Link } from 'react-router-dom';
import { Minus, Plus, X } from 'lucide-react';
import { useShop } from '../lib/shop-context';
import { formatPrice } from '../lib/products';

const SHIPPING_THRESHOLD = 15000;
const SHIPPING_COST = 800;

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart } = useShop();

  const shipping = cartTotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = cartTotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-display text-4xl font-normal uppercase mb-4">SHOPPING BAG</h1>
        <p className="text-sm text-muted mb-8">Your bag is empty.</p>
        <Link
          to="/collections"
          className="border border-black text-black text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-black hover:text-white transition-colors"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl font-normal uppercase mb-10">SHOPPING BAG</h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
        {/* Cart items */}
        <div className="divide-y divide-black/10">
          {cart.map((item) => (
            <div key={`${item.product.slug}-${item.size}`} className="flex gap-5 py-6">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-24 h-24 object-cover object-center bg-cream shrink-0 rounded-sm"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="font-semibold text-sm hover:text-[color:var(--gold)] transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-muted mt-1">{item.product.type}</p>
                    {item.size && <p className="text-xs text-muted">Size: {item.size}</p>}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.slug, item.size)}
                    aria-label="Remove"
                    className="text-muted hover:text-black transition-colors shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-black/20">
                    <button
                      onClick={() => updateQty(item.product.slug, item.size, item.qty - 1)}
                      className="w-8 h-8 grid place-items-center hover:bg-cream transition-colors"
                      aria-label="Decrease"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.product.slug, item.size, item.qty + 1)}
                      className="w-8 h-8 grid place-items-center hover:bg-cream transition-colors"
                      aria-label="Increase"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <p className="font-semibold text-sm">{formatPrice(item.product.price * item.qty)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="bg-cream p-8">
          <h2 className="font-semibold text-sm uppercase tracking-[0.2em] mb-6">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
          </div>
          {cartTotal < SHIPPING_THRESHOLD && (
            <p className="text-xs text-muted mt-3">
              Add {formatPrice(SHIPPING_THRESHOLD - cartTotal)} more for free shipping.
            </p>
          )}
          <div className="border-t border-black/15 mt-5 pt-5 flex justify-between font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link
            to="/checkout"
            className="block text-center w-full mt-6 bg-black text-white text-[11px] uppercase tracking-[0.3em] py-4 hover:bg-[color:var(--gold)] hover:text-black transition-colors"
          >
            CHECKOUT
          </Link>
          <button
            onClick={clearCart}
            className="w-full mt-3 text-xs text-muted hover:text-black transition-colors uppercase tracking-widest py-2"
          >
            Clear bag
          </button>
          <Link
            to="/collections"
            className="block text-center mt-4 text-xs uppercase tracking-widest text-muted hover:text-black transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
