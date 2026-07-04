import { ProductGrid } from '../components/common/ProductCard';
import { Newsletter } from '../components/common/Newsletter';
import { products } from '../lib/products';
import { useSEO } from '../lib/seo';

const specialItems = products.filter((p) => p.isSpecialEdition || p.badge === 'LIMITED');

export default function SpecialEditionPage() {
  useSEO({
    title: 'Special Edition Oud — Limited Arabian Oud Perfumes',
    description:
      'Explore limited-edition Arabian oud perfumes at OudGlobal — tobacco oud, royal oud and pure oud attar blends in Pakistan.',
    keywords: 'special edition oud, tobacco oud, oud attar, royal oud, arabian oud pakistan',
  });
  return (
    <div>
      {/* Banner */}
      <section className="relative h-64 md:h-80 overflow-hidden bg-black">
        <img
          src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&q=75&fit=crop&w=1400&h=600"
          alt="Special Edition"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-[11px] tracking-[0.4em] uppercase text-white/60 mb-3">Collector's Editions</p>
          <h1 className="font-display text-4xl md:text-5xl font-normal uppercase">SPECIAL EDITION</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-sm text-muted mb-12">
          Limited releases and exclusive fragrances handcrafted to celebrate the spirit of oriental perfumery.
        </p>
        <ProductGrid items={specialItems} />
      </div>

      <Newsletter />
    </div>
  );
}
