import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Heart, ChevronDown } from 'lucide-react';
import { products, formatPrice, productGallery } from '../lib/products';
import { ProductCard } from '../components/common/ProductCard';
import { useShop } from '../lib/shop-context';
import { useSEO } from '../lib/seo';

type AccordionKey = 'description' | 'notes' | 'shipping';

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug) ?? products[0];
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const wished = wishlist.includes(product.slug);

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] ?? '');
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<AccordionKey | null>('description');
  const [added, setAdded] = useState(false);

  const gallery = productGallery(product);
  const [activeImg, setActiveImg] = useState(gallery[0]);

  // Reset the selected image/size when navigating to a different product
  useEffect(() => {
    setActiveImg(gallery[0]);
    setSelectedSize(product.sizes?.[0] ?? '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  const related = products.filter((p) => p.slug !== product.slug && !p.isTester).slice(0, 4);

  // ── Per-product SEO ──────────────────────────────────────────
  useSEO({
    title: `${product.name} — ${product.subtitle} | OudGlobal`,
    description: `${product.name}: ${product.description} Buy ${product.name} oud perfume online in Pakistan at OudGlobal for ${formatPrice(product.price)}.`,
    keywords: `${product.name.toLowerCase()}, ${product.subtitle.toLowerCase()}, oud perfume, arabian oud, oud perfume price in pakistan`,
  });

  // Product structured data (rich results: price, availability, brand)
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { '@type': 'Brand', name: 'OudGlobal' },
    category: product.category,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: product.price,
      availability: 'https://schema.org/InStock',
      url: `https://oudglobal.com/product/${product.slug}`,
    },
  };

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function toggle(key: AccordionKey) {
    setOpen((prev) => (prev === key ? null : key));
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="text-[11px] tracking-[0.2em] uppercase text-black/50 flex gap-2 items-center">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-black transition-colors">Collections</Link>
          <span>/</span>
          <span className="text-black">{product.name.toUpperCase()}</span>
        </nav>
      </div>

      {/* Product detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Images */}
          <div>
            <div className="bg-cream aspect-square overflow-hidden rounded-sm">
              <img
                src={activeImg}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3 mt-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setActiveImg(img)}
                    aria-label={`View image ${i + 1}`}
                    className={`bg-cream aspect-square overflow-hidden border transition-colors rounded-sm ${
                      activeImg === img ? 'border-black' : 'border-transparent hover:border-black/30'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover object-center" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.badge && (
              <span
                className={`inline-block text-[10px] tracking-widest font-bold px-2 py-1 mb-4 ${
                  product.badge === 'BEST SELLER' ? 'bg-black text-white' : 'bg-[color:var(--red-badge)] text-white'
                }`}
              >
                {product.badge}
              </span>
            )}
            <h1 className="font-display text-4xl md:text-5xl font-normal uppercase leading-tight">{product.name}</h1>
            <p className="text-sm text-black/50 mt-2">{product.type}</p>
            <p className="text-2xl font-bold mt-5">{formatPrice(product.price)}</p>

            {/* Size picker */}
            {product.sizes && product.sizes.length > 1 && (
              <div className="mt-8">
                <p className="text-[11px] tracking-[0.3em] uppercase font-semibold mb-3">SIZE</p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 text-xs border transition-colors ${
                        selectedSize === s
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/30 hover:border-black'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center border border-black/20">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 grid place-items-center hover:bg-cream transition-colors"
                  aria-label="Decrease"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 grid place-items-center hover:bg-cream transition-colors"
                  aria-label="Increase"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 bg-black text-white text-[11px] uppercase tracking-[0.3em] py-4 hover:bg-[color:var(--gold)] hover:text-black transition-colors"
              >
                <ShoppingBag size={16} />
                {added ? 'ADDED ✓' : 'ADD TO CART'}
              </button>
              <button
                onClick={() => toggleWishlist(product.slug)}
                aria-label="Wishlist"
                className="w-14 grid place-items-center border border-black/20 hover:border-black transition-colors"
              >
                <Heart className={`w-5 h-5 ${wished ? 'fill-[color:var(--red-badge)] text-[color:var(--red-badge)]' : ''}`} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex gap-6 text-xs text-black/50">
              <span>Free Shipping over PKR 15K</span>
              <span>14-day returns</span>
              <span>100% Authentic</span>
            </div>

            {/* Accordion */}
            <div className="mt-10 border-t border-black/10 divide-y divide-black/10">
              {[
                { key: 'description' as AccordionKey, label: 'Description' },
                { key: 'notes' as AccordionKey, label: 'Fragrance Notes' },
                { key: 'shipping' as AccordionKey, label: 'Shipping & Returns' },
              ].map(({ key, label }) => (
                <div key={key}>
                  <button
                    onClick={() => toggle(key)}
                    className="w-full flex items-center justify-between py-4 text-sm font-semibold uppercase tracking-[0.15em] text-left"
                  >
                    {label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${open === key ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open === key && (
                    <div className="pb-5 text-sm text-black/60 leading-7">
                      {key === 'description' && <p>{product.longDescription ?? product.description}</p>}
                      {key === 'notes' && product.notes && (
                        <div className="space-y-2">
                          {product.notes.top && <p><span className="font-semibold text-black">Top:</span> {product.notes.top.join(', ')}</p>}
                          {product.notes.heart && <p><span className="font-semibold text-black">Heart:</span> {product.notes.heart.join(', ')}</p>}
                          {product.notes.base && <p><span className="font-semibold text-black">Base:</span> {product.notes.base.join(', ')}</p>}
                        </div>
                      )}
                      {key === 'notes' && !product.notes && <p>Fragrance notes information coming soon.</p>}
                      {key === 'shipping' && (
                        <div className="space-y-2">
                          <p>Free shipping on all orders over PKR 15,000.</p>
                          <p>Standard delivery: 3–5 business days.</p>
                          <p>14-day return policy on unopened items.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* You may also like */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="font-display text-3xl font-normal uppercase text-center mb-10">YOU MAY ALSO LIKE</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
