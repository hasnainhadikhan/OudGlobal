import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useShop } from '../lib/shop-context';
import { products, formatPrice } from '../lib/products';
import { ProductCard } from '../components/common/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useShop();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.slug));

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <Heart size={36} className="text-black/20 mb-5" />
        <h1 className="font-display text-4xl font-normal uppercase mb-4">WISHLIST</h1>
        <p className="text-sm text-muted mb-8">Your wishlist is empty.</p>
        <Link
          to="/collections"
          className="border border-black text-black text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-black hover:text-white transition-colors"
        >
          EXPLORE THE COLLECTION
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl font-normal uppercase mb-2">WISHLIST</h1>
      <p className="text-sm text-muted mb-10">{wishlistProducts.length} saved item{wishlistProducts.length !== 1 ? 's' : ''}</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
        {wishlistProducts.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
