import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { ProductGrid } from '../components/common/ProductCard';
import { Newsletter } from '../components/common/Newsletter';
import { products, type Product } from '../lib/products';
import { useSEO } from '../lib/seo';

const categories = ['All Products', 'Perfumes', 'Arabian Blends', 'Home Fragrances', 'Dehn Oud', 'Gift Sets'];
const genders = ['All', 'For Her', 'For Him', 'Unisex'];

// Does a product list this scent note anywhere in its top/heart/base notes?
function hasNote(product: Product, note: string): boolean {
  if (!product.notes) return false;
  const all = [
    ...(product.notes.top ?? []),
    ...(product.notes.heart ?? []),
    ...(product.notes.base ?? []),
  ];
  return all.some((n) => n.toLowerCase().includes(note.toLowerCase()));
}

export default function CollectionsPage() {
  const [category, setCategory] = useState('All Products');
  const [gender, setGender] = useState('All');
  const [searchParams, setSearchParams] = useSearchParams();
  const note = searchParams.get('note');

  useSEO({
    title: note
      ? `${note} Oud Perfumes — Shop ${note} Fragrances`
      : 'Oud Perfume Collection — Arabian Oud Fragrances in Pakistan',
    description: note
      ? `Shop ${note} oud perfumes at OudGlobal. Hand-blended Arabian ${note} fragrances with the best oud perfume price in Pakistan.`
      : 'Browse the full OudGlobal collection of Arabian oud perfumes in Pakistan — white oud, black oud, royal oud, amber oud, oud rose and oud attar.',
    keywords: `${note ? note.toLowerCase() + ' oud, ' : ''}oud perfume, arabian oud, oud perfume price in pakistan, white oud, black oud, royal oud`,
  });

  const clearNote = () => {
    searchParams.delete('note');
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = products.filter((p) => {
    if (p.isTester) return false;
    const catMatch =
      category === 'All Products' ||
      p.category === category ||
      (category === 'Dehn Oud' && p.category === 'Arabian Blends');
    const genderMatch = gender === 'All' || p.gender === gender;
    const noteMatch = !note || hasNote(p, note);
    return catMatch && genderMatch && noteMatch;
  });

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-12">
          <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 mb-3">The House</p>
          <h1 className="font-display text-4xl md:text-5xl font-normal uppercase">COLLECTIONS</h1>
          <p className="text-sm text-muted mt-3">
            Browse our complete catalog of hand-blended oriental fragrances.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar filters */}
          <aside className="lg:w-48 shrink-0">
            <div className="mb-8">
              <h3 className="text-[11px] tracking-[0.3em] uppercase font-semibold mb-4">Category</h3>
              <ul className="space-y-2">
                {categories.map((c) => (
                  <li key={c}>
                    <button
                      onClick={() => setCategory(c)}
                      className={`text-sm transition-colors ${
                        category === c
                          ? 'text-[color:var(--gold)] font-semibold'
                          : 'text-black/60 hover:text-black'
                      }`}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] tracking-[0.3em] uppercase font-semibold mb-4">Gender</h3>
              <ul className="space-y-2">
                {genders.map((g) => (
                  <li key={g}>
                    <button
                      onClick={() => setGender(g)}
                      className={`text-sm transition-colors ${
                        gender === g
                          ? 'text-[color:var(--gold)] font-semibold'
                          : 'text-black/60 hover:text-black'
                      }`}
                    >
                      {g}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-8">
              <p className="text-sm text-muted">{filtered.length} products</p>
              {note && (
                <button
                  onClick={clearNote}
                  className="inline-flex items-center gap-2 border border-black/20 text-[11px] uppercase tracking-[0.2em] px-3 py-1.5 hover:bg-black hover:text-white transition-colors"
                >
                  Note: {note}
                  <X size={12} />
                </button>
              )}
            </div>
            {filtered.length === 0 ? (
              <p className="text-sm text-muted py-16 text-center">
                No fragrances match this selection.
              </p>
            ) : (
              <ProductGrid items={filtered} />
            )}
          </div>
        </div>
      </div>

      <Newsletter />
    </div>
  );
}
