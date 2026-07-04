import { Link } from 'react-router-dom';
import { ProductCard } from '../components/common/ProductCard';
import { Newsletter } from '../components/common/Newsletter';
import { products, scentNotes } from '../lib/products';
import { useSEO } from '../lib/seo';
import heroMain from '../assets/hero-main.jpg';
import heroSpecial from '../assets/hero-special.jpg';
import life1 from '../assets/lifestyle-1.jpg';
import life2 from '../assets/lifestyle-2.jpg';
const bestsellers = products.filter((p) => p.badge === 'BEST SELLER');
const allFragrances = products.filter((p) => !p.isTester);

export default function HomePage() {
  useSEO({
    title: 'OudGlobal — Arabian Oud Perfume in Pakistan | Buy Oud Online',
    description:
      'Buy premium Arabian oud perfume in Pakistan at OudGlobal. White oud, black oud, royal oud, amber oud & oud attar — hand-blended fragrances at the best oud perfume price in Pakistan.',
    keywords:
      'oud perfume, arabian oud, oud perfume price in pakistan, white oud, black oud, royal oud, amber oud, oud attar, best oud',
  });

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative h-[90vh] min-h-[580px] overflow-hidden bg-black">
        {/* Full-bleed background image */}
        <img
          src={heroMain}
          alt="Royal Oud — Arabian Oud Perfume Collection"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark overlay — heavier on the left so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Content aligned to the header column (logo's left edge) */}
        <div className="relative z-10 h-full">
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-xl">
              <p className="text-[11px] tracking-[0.4em] uppercase text-gold mb-5">
                2026 COLLECTION
              </p>
              <h1 className="font-anton text-[clamp(4rem,10vw,8rem)] uppercase leading-none text-white">
                ROYAL<br />OUD
              </h1>
              <p className="mt-6 text-sm leading-7 text-white/80 max-w-sm">
                An opulent symphony of aged Cambodian oud,<br />
                Bulgarian rose, and rare saffron — the finest<br />
                arabian oud perfume in Pakistan.
              </p>
              <Link
                to="/collections"
                className="mt-8 inline-block bg-gold text-black text-[11px] font-bold uppercase tracking-[0.3em] px-8 py-4 hover:bg-white transition-colors"
              >
                DISCOVER
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Explore Best Trends ── */}
      <section className="bg-black text-white py-24">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-[11px] tracking-[0.3em] uppercase text-white/50 mb-3">Explore Our Best Current Trends</p>
              <h2 className="font-display text-4xl md:text-5xl font-normal uppercase leading-tight">
                EXPLORE OUR BEST<br />CURRENT TRENDS
              </h2>
              <p className="mt-4 text-sm text-white/70 max-w-md leading-7">
                Curated favourites from the house of OudGlobal.
              </p>
            </div>
            <Link
              to="/new-arrivals"
              className="self-start md:self-auto border border-white text-white text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-white hover:text-black transition-colors whitespace-nowrap"
            >
              EXPLORE
            </Link>
          </div>
        </div>
      </section>

      {/* ── Shop By Scent Note ── */}
      <section className="mt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 text-center mb-3">Shop By Scent Note</p>
        <h2 className="font-display text-4xl font-normal uppercase text-center mb-12">
          SHOP BY SCENT NOTE
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {scentNotes.map((note) => (
            <Link
              key={note.name}
              to={`/collections?note=${encodeURIComponent(note.name)}`}
              className="group cursor-pointer"
            >
              <div className="aspect-square overflow-hidden bg-cream rounded-full">
                <img
                  src={note.img}
                  alt={note.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="text-center text-[11px] tracking-[0.3em] uppercase mt-3 font-semibold group-hover:text-[color:var(--gold)] transition-colors">{note.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Our Philosophy ── */}
      <section className="bg-cream py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 mb-3">Our Philosophy</p>
            <h2 className="font-display text-4xl md:text-5xl font-normal uppercase leading-tight mb-6">
              EXCEPTIONAL ORIENTAL<br />FRAGRANCES, PRESENTED<br />IN SUPERB PACKAGING.
            </h2>
            <p className="text-sm text-muted leading-7 max-w-md">
              For over a decade, OudGlobal has hand-blended rare ingredients sourced from
              across the Arabian peninsula — Cambodian oud, Taif rose, Mysore sandalwood — into
              compositions worthy of royalty. Each bottle is a small ceremony.
            </p>
            <Link
              to="/about-us"
              className="mt-8 inline-block border border-black text-black text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-black hover:text-white transition-colors"
            >
              READ OUR STORY
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={life1}
              alt="Atelier"
              className="w-full aspect-[3/4] object-cover"
            />
            <img
              src={life2}
              alt="Fragrance"
              className="w-full aspect-[3/4] object-cover mt-8"
            />
          </div>
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 mb-3">Bestsellers</p>
            <h2 className="font-display text-4xl font-normal uppercase">LOVED BY MANY</h2>
          </div>
          <Link
            to="/collections"
            className="text-[11px] uppercase tracking-[0.3em] hover:text-[color:var(--gold)] transition-colors"
          >
            VIEW ALL
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {bestsellers.slice(0, 4).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ── Gift Card Banner ── */}
      <section className="relative overflow-hidden bg-black h-80 md:h-96">
        <img
          src={heroSpecial}
          alt="OudGlobal Gift Card — Arabian oud perfume"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-[11px] tracking-[0.4em] uppercase text-white/60 mb-3">The Perfect Gift</p>
          <h2 className="font-display text-4xl md:text-5xl font-normal uppercase">
            OUDGLOBAL GIFT CARD
          </h2>
          <Link
            to="/collections"
            className="mt-8 inline-block border border-white text-white text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-white hover:text-black transition-colors"
          >
            BUY A GIFT CARD
          </Link>
        </div>
      </section>

      {/* ── All Fragrances ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 text-center mb-3">All Fragrances</p>
        <h2 className="font-display text-4xl font-normal uppercase text-center mb-12">
          ALL FRAGRANCES
        </h2>
        <p className="text-sm text-muted text-center mb-12">Discover the complete collection.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {allFragrances.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <Newsletter />
    </div>
  );
}
