import { FlaskConical, Truck, Sparkles } from 'lucide-react';
import { ProductGrid } from '../components/common/ProductCard';
import { Newsletter } from '../components/common/Newsletter';
import { products } from '../lib/products';
import { useSEO } from '../lib/seo';
import heroTester from '../assets/hero-special.jpg';

const testers = products.filter((p) => p.isTester || p.category === 'Testers');

const steps = [
  { icon: FlaskConical, title: 'Sample First', desc: 'Try a 3ml sample of any signature oud before buying the full bottle.' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Testers ship across Pakistan in 3–5 business days, flat-rate.' },
  { icon: Sparkles, title: 'Find Your Signature', desc: 'Discover the arabian oud that suits your skin — risk-free.' },
];

export default function TestersPage() {
  useSEO({
    title: 'Oud Perfume Testers & Samples — Try Before You Buy',
    description:
      'Try Arabian oud perfume samples at OudGlobal Pakistan. Affordable oud attar and 3ml perfume testers before you buy the full bottle.',
    keywords: 'oud perfume tester, oud attar sample, arabian oud pakistan, oud perfume price in pakistan',
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden bg-black">
        <img
          src={heroTester}
          alt="OudGlobal testers — try Arabian oud perfume samples"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/40" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">Try Before You Commit</p>
          <h1 className="font-anton text-[clamp(3rem,8vw,5.5rem)] uppercase leading-none">Testers</h1>
          <p className="mt-4 text-sm md:text-base text-white/75 max-w-md leading-7">
            Sample-size versions of our signature Arabian oud fragrances — discover your scent
            before investing in the full bottle.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8 py-12">
          {steps.map(({ icon: Icon, title, desc }) => (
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
          <h2 className="font-display text-2xl md:text-3xl font-normal uppercase">Available Testers</h2>
          <p className="text-sm text-muted">{testers.length} samples</p>
        </div>
        {testers.length === 0 ? (
          <p className="text-sm text-muted py-16 text-center">No testers available right now.</p>
        ) : (
          <ProductGrid items={testers} />
        )}
      </section>

      <Newsletter />
    </div>
  );
}
