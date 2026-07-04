import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../../lib/products';
import { formatPrice } from '../../lib/products';
import { useShop } from '../../lib/shop-context';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const wished = wishlist.includes(product.slug);

  return (
    <div className="group">
      <div className="relative overflow-hidden bg-cream aspect-square rounded-sm">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={`${product.name} — ${product.subtitle} | Arabian oud perfume Pakistan`}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] tracking-widest font-bold px-2 py-1 leading-none ${
              product.badge === 'NEW' || product.badge === 'LIMITED'
                ? 'bg-[color:var(--red-badge)] text-white'
                : 'bg-black text-white'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 w-9 h-9 grid place-items-center bg-white/90 hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wished ? 'fill-[color:var(--red-badge)] text-[color:var(--red-badge)]' : 'text-black'
            }`}
          />
        </button>

        {/* Add to cart — slides up on hover */}
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 right-0 bg-black text-white text-[10px] uppercase tracking-widest py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          Add to Cart
        </button>
      </div>

      <div className="pt-4 text-center">
        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="text-sm font-semibold text-black tracking-wide hover:text-[color:var(--gold)] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-black/50 mt-1">{product.subtitle}</p>
        <p className="text-sm font-bold mt-2 text-black">{formatPrice(product.price)}</p>
      </div>
    </div>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  if (items.length === 0)
    return <p className="text-center text-muted py-16 text-sm">No products found.</p>;
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
