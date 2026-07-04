import { Link } from 'react-router-dom';
import { Newsletter } from '../components/common/Newsletter';
import { useSEO } from '../lib/seo';
import heroAbout from '../assets/lifestyle-1.jpg';
import boutique from '../assets/lifestyle-2.jpg';

const milestones = [
  { year: '2018', title: 'Founded', desc: 'OudGlobal opens its first atelier in Riyadh.' },
  { year: '2021', title: 'FIFI Awards', desc: 'Royal Oud wins Best Oriental Composition.' },
  { year: '2024', title: 'Global Stores', desc: 'Boutiques open in Dubai, Karachi, and London.' },
];

const pillars = [
  { no: 'I', title: 'Rare Materials', desc: 'Aged Cambodian oud, Taif rose and Mysore sandalwood, sourced ourselves.' },
  { no: 'II', title: 'Hand-Blended', desc: 'Every composition is mixed and matured by hand in small batches.' },
  { no: 'III', title: 'Slow Time', desc: 'No shortcuts — oud aged for over a decade before it ever meets a bottle.' },
];

export default function AboutUsPage() {
  useSEO({
    title: 'About OudGlobal — Arabian Oud Perfume House in Pakistan',
    description:
      'OudGlobal hand-blends premium Arabian oud perfumes — Cambodian oud, Taif rose and Mysore sandalwood — bringing authentic arabian oud to Pakistan since 2018.',
    keywords: 'oud global, arabian oud, oud perfume house, arabian oud pakistan',
  });

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative h-[62vh] min-h-[420px] overflow-hidden bg-black">
        <img
          src={heroAbout}
          alt="OudGlobal atelier — Arabian oud perfume house"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">Est. 2018 · Riyadh</p>
          <h1 className="font-anton text-[clamp(3rem,8vw,6rem)] uppercase leading-none">
            OUR HERITAGE
          </h1>
          <p className="mt-5 text-sm md:text-base text-white/75 max-w-md leading-7">
            The house of Arabian oud — hand-blended fragrances born of rare materials and slow time.
          </p>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 mb-4">Our Story</p>
        <h2 className="font-display text-3xl md:text-4xl font-normal uppercase mb-8 leading-tight">
          A HOUSE BUILT ON<br />RARE MATERIALS
        </h2>
        <span className="block w-12 h-px bg-[color:var(--gold)] mx-auto mb-8" />
        <div className="space-y-5 text-sm text-muted leading-8">
          <p>
            OudGlobal was founded in Riyadh in 2018 with a simple ambition: to bring the finest
            Arabian oud perfumes to the world, uncompromised. Every drop is hand-blended from
            materials we source ourselves — Cambodian oud aged for over a decade, Taif rose
            harvested at dawn, Mysore sandalwood, and saffron from Iran's Khorasan province.
          </p>
          <p>
            Today, our pieces have been honoured at the FIFI Awards and gifted by royal households
            across the Gulf. But the soul of the house remains unchanged — small batches, slow time,
            real ingredients.
          </p>
        </div>
      </section>

      {/* ── Pillars ── */}
      <section className="bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-12">
          {pillars.map((p) => (
            <div key={p.no} className="text-center">
              <p className="font-display text-4xl text-[color:var(--gold)] mb-4">{p.no}</p>
              <h3 className="font-semibold text-sm uppercase tracking-[0.2em] mb-3">{p.title}</h3>
              <p className="text-sm text-white/60 leading-7">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 text-center mb-3">Milestones</p>
        <h2 className="font-display text-3xl md:text-4xl font-normal uppercase text-center mb-14">
          THE JOURNEY
        </h2>
        <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-10">
          {milestones.map((m) => (
            <div key={m.year} className="text-center border-t-2 border-[color:var(--gold)] pt-6">
              <p className="font-display text-5xl font-normal text-[color:var(--gold)]">{m.year}</p>
              <h3 className="font-semibold text-sm uppercase tracking-[0.2em] mt-3 mb-2">{m.title}</h3>
              <p className="text-sm text-muted leading-7">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Boutique ── */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-0 items-stretch">
          <div className="overflow-hidden">
            <img
              src={boutique}
              alt="OudGlobal boutique in Karachi"
              className="w-full h-full min-h-[320px] object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16">
            <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 mb-3">Our Boutiques</p>
            <h2 className="font-display text-4xl font-normal uppercase mb-5">VISIT THE HOUSE</h2>
            <p className="text-sm text-muted leading-7 mb-5 max-w-md">
              Experience the full collection of Arabian oud perfumes in person at our flagship
              boutiques. Our fragrance consultants are available to guide your discovery.
            </p>
            <div className="border-t border-black/10 pt-5">
              <p className="font-semibold text-sm">Karachi Flagship</p>
              <p className="text-sm text-muted mt-1">Zamzama Boulevard, DHA Phase V, Karachi</p>
            </div>
            <Link
              to="/collections"
              className="mt-8 inline-block self-start bg-black text-white text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-[color:var(--gold)] hover:text-black transition-colors"
            >
              Shop the Collection
            </Link>
          </div>
        </div>
      </section>

      {/* ── Careers CTA ── */}
      <section className="bg-black text-white py-20 text-center px-4">
        <p className="text-[11px] tracking-[0.4em] uppercase text-white/50 mb-3">Careers</p>
        <h2 className="font-display text-3xl md:text-4xl font-normal uppercase mb-4">JOIN OUR HOUSE</h2>
        <p className="text-sm text-white/60 mb-8 max-w-md mx-auto leading-7">
          We're always looking for passionate fragrance lovers to join our growing team.
        </p>
        <Link
          to="/contact"
          className="inline-block border border-white text-white text-[11px] uppercase tracking-[0.3em] px-8 py-3.5 hover:bg-white hover:text-black transition-colors"
        >
          Get in Touch
        </Link>
      </section>

      <Newsletter />
    </div>
  );
}
