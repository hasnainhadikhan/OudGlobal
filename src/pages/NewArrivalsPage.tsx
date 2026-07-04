import { Sparkles, Leaf, BadgeCheck } from 'lucide-react';
import { ProductGrid } from '../components/common/ProductCard';
import { Newsletter } from '../components/common/Newsletter';
import { products } from '../lib/products';
import { useSEO } from '../lib/seo';
import heroNew from '../assets/hero-main.jpg';

const newProducts = products.filter((p) => p.badge === 'NEW');

const highlights = [
  { icon: Sparkles, title: 'Freshly Blended', desc: 'Our newest Arabian oud compositions, released this season.' },
  { icon: Leaf, title: 'Rare Ingredients', desc: 'Aged Cambodian oud, Taif rose and amber — sourced ourselves.' },
  { icon: BadgeCheck, title: 'Limited Batches', desc: 'Small-batch releases, hand-bottled in our atelier.' },
];

export default function NewArrivalsPage() {
  useSEO({
    title: 'New Arrivals — Latest Arabian Oud Perfumes in Pakistan',
    description:
      'Discover the latest Arabian oud perfumes at OudGlobal Pakistan — new white oud, black oud, royal oud and oud rose fragrances, freshly blended.',
    keywords: 'new oud perfume, arabian oud, oud perfume pakistan, royal oud, black oud',
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden bg-black">
        <img
          src={heroNew}
          alt="OudGlobal new arrivals — latest Arabian oud perfumes"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/40" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">Fresh from the Atelier</p>
          <h1 className="font-anton text-[clamp(3rem,8vw,5.5rem)] uppercase leading-none">New Arrivals</h1>
          <p className="mt-4 text-sm md:text-base text-white/75 max-w-md leading-7">
            The latest Arabian oud releases from the house of OudGlobal — freshly blended,
            in limited batches.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8 py-12">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 grid place-items-center border border-black/15 rounded-full text-[color:var(--gold)] mb-4">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-sm uppercase tracking-[0.2em] mb-2">{title}</h3>
              <p className="text-sm text-muted leading-7 max-w-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-normal uppercase">Latest Releases</h2>
          <p className="text-sm text-muted">{newProducts.length} new</p>
        </div>
        {newProducts.length === 0 ? (
          <p className="text-sm text-muted py-16 text-center">No new arrivals right now — check back soon.</p>
        ) : (
          <ProductGrid items={newProducts} />
        )}
      </section>

      <Newsletter />
    </div>
  );
}
