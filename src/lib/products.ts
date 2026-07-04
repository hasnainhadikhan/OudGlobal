// ─── Asset imports (local product images) ──────────────────────
import product1 from '../assets/product-1.jpg';
import product2 from '../assets/product-2.jpg';
import product3 from '../assets/product-3.jpg';
import product4 from '../assets/product-4.jpg';

export type Product = {
  id: string;
  name: string;
  slug: string;
  type: string;
  price: number;
  badge?: 'BEST SELLER' | 'NEW' | 'LIMITED';
  category: string;
  description: string;
  longDescription?: string;
  image: string;
  images?: string[];
  subtitle: string;
  sizes?: string[];
  notes?: { top?: string[]; heart?: string[]; base?: string[] };
  isSpecialEdition?: boolean;
  isTester?: boolean;
  gender?: 'For Him' | 'For Her' | 'Unisex';
};

export type ScentNote = {
  name: string;
  img: string;
};

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString('en-PK')}`;
}

// ─── Scent note section images ──────────────────────────────────
// Using product-1..4 for first four notes, Unsplash for last two
export const scentNotes: ScentNote[] = [
  { name: 'OUD',        img: product1 },
  { name: 'ROSE',       img: product3 },
  { name: 'SANDALWOOD', img: product4 },
  { name: 'BERGAMOT',   img: product2 },
  // Saffron — warm amber-toned fragrance bottle
  { name: 'SAFFRON',    img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&q=75&fit=crop&w=500&h=500' },
  // Amber — deep golden resin bottle
  { name: 'AMBER',      img: 'https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&q=75&fit=crop&w=500&h=500' },
];

// ─── Perfume / oud gallery shots ───────────────────────────────
// Curated luxury-fragrance photography (Unsplash — search: "oud").
// Used to build the product-detail image gallery when a product has no
// bespoke `images` array of its own.
function unsplash(id: string): string {
  return `https://images.unsplash.com/${id}?auto=format&q=75&fit=crop&w=900&h=900`;
}

export const perfumeShots: string[] = [
  unsplash('photo-1619994121345-b61cd610c5a6'), // rose eau de parfum
  unsplash('photo-1547887538-e3a2f32cb1cc'),    // fragrance gift set trio
  unsplash('photo-1522337660859-02fbefca4702'), // golden luxury bottle
  unsplash('photo-1592945403244-b3fbafd7f539'), // amber-toned bottle
  unsplash('photo-1615634260167-c8cdede054de'), // dark parfum bottle
  unsplash('photo-1610461888750-10bfc601b874'), // golden fragrance
  unsplash('photo-1541643600914-78b084683601'), // luxury perfume flacon
  unsplash('photo-1594035910387-fea47794261f'), // amber glass bottle
];

// Build a de-duplicated gallery for a product: its own image first,
// then complementary perfume shots (skipping any that repeat the main image).
export function productGallery(product: Product): string[] {
  if (product.images?.length) return product.images;
  const base = product.image.split('?')[0];
  const extras = perfumeShots.filter((url) => url.split('?')[0] !== base).slice(0, 3);
  return [product.image, ...extras];
}

// ─── Products (named for top Google-Trends oud queries) ─────────
const baseProducts: Product[] = [
  {
    // Royal Oud — flagship, "royal oud" / "royal oud perfume"
    id: 'royal-oud',
    name: 'Royal Oud',
    slug: 'royal-oud',
    type: 'Eau de Parfum 100ml',
    price: 18500,
    badge: 'BEST SELLER',
    category: 'Perfumes',
    subtitle: 'Aged Cambodian Oud & Saffron',
    description: 'Our signature royal oud perfume — aged Cambodian oud, Bulgarian rose and rare saffron, hand-bottled in our atelier.',
    longDescription: 'A luminous arabian oud composition of oud, amber and rose for a statement evening fragrance. Royal Oud is crafted for those who seek the richest expressions of Arabian perfumery.',
    image: product1,
    sizes: ['10ml', '50ml', '100ml'],
    notes: { top: ['Saffron', 'Bergamot'], heart: ['Bulgarian Rose', 'Oud'], base: ['Amber', 'Musk', 'Sandalwood'] },
    isSpecialEdition: true,
    gender: 'Unisex',
  },
  {
    // Black Oud — "black oud" / "black oud perfume"
    id: 'black-oud',
    name: 'Black Oud',
    slug: 'black-oud',
    type: 'Eau de Parfum 75ml',
    price: 14200,
    badge: 'BEST SELLER',
    category: 'Perfumes',
    subtitle: 'Saffron, Black Oud & Dark Woods',
    description: 'A bold black oud perfume of saffron, deep oud and dark woods for a mysterious signature scent.',
    longDescription: 'Deep, smoky and authoritative. Black Oud opens with rich saffron and transitions into a heart of pure black oud, resting on a bed of vetiver and dark cedarwood.',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&q=75&fit=crop&w=900&h=900',
    sizes: ['50ml', '75ml'],
    notes: { top: ['Saffron', 'Cardamom'], heart: ['Black Oud', 'Leather'], base: ['Vetiver', 'Cedarwood', 'Musk'] },
    gender: 'For Him',
  },
  {
    // White Oud — "white oud" / "white oud perfume" (highest oud-variant interest)
    id: 'white-oud',
    name: 'White Oud',
    slug: 'white-oud',
    type: 'Eau de Parfum 75ml',
    price: 13800,
    badge: 'BEST SELLER',
    category: 'Perfumes',
    subtitle: 'Clean Musk, Amber & White Oud',
    description: 'A fresh, clean white oud perfume of soft musk, amber and luminous oriental florals.',
    longDescription: 'White Oud is a modern, wearable take on arabian oud — opening with airy bergamot and white florals, settling into a smooth white oud and musk base that lasts all day.',
    image: product2,
    sizes: ['50ml', '75ml'],
    notes: { top: ['Bergamot', 'Neroli'], heart: ['White Florals', 'Oud'], base: ['White Musk', 'Amber'] },
    gender: 'Unisex',
  },
  {
    // Oud Wood — "oud wood"
    id: 'oud-wood',
    name: 'Oud Wood',
    slug: 'oud-wood',
    type: 'Eau de Parfum 100ml',
    price: 11500,
    category: 'Arabian Blends',
    subtitle: 'Smoky Oud, Cedar & Incense',
    description: 'A warm woody oud composition of smoky oud, cedar and Arabian incense.',
    longDescription: 'Close your eyes and the fragrance of a royal majlis surrounds you. Oud Wood layers smoky oud and cedarwood with rose water and amber for a deeply comforting, long-lasting experience.',
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?auto=format&q=75&fit=crop&w=900&h=900',
    sizes: ['100ml'],
    notes: { top: ['Smoke', 'Incense'], heart: ['Oud', 'Cedarwood'], base: ['Amber', 'Sandalwood'] },
    gender: 'Unisex',
  },
  {
    // Amber Oud — "amber oud" / "haramain amber oud" (breakout)
    id: 'amber-oud',
    name: 'Amber Oud',
    slug: 'amber-oud',
    type: 'Eau de Parfum 100ml',
    price: 16200,
    badge: 'NEW',
    category: 'Arabian Blends',
    subtitle: 'Golden Amber, Oud & Vanilla',
    description: 'A warm amber oud perfume of golden amber, resinous oud and creamy vanilla.',
    longDescription: 'Amber Oud wraps rich golden amber around a heart of arabian oud, softened with vanilla and tonka. A cozy, radiant amber oud for cooler evenings.',
    image: 'https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&q=75&fit=crop&w=900&h=900',
    sizes: ['50ml', '100ml'],
    notes: { top: ['Bergamot', 'Spice'], heart: ['Amber', 'Oud'], base: ['Vanilla', 'Tonka', 'Musk'] },
    gender: 'Unisex',
  },
  {
    // Oud Rose — "oud rose" / "oud and roses"
    id: 'oud-rose',
    name: 'Oud Rose',
    slug: 'oud-rose',
    type: 'Eau de Parfum 50ml',
    price: 9800,
    badge: 'NEW',
    category: 'Perfumes',
    subtitle: 'Taif Rose & Oud',
    description: 'A regal oud rose fragrance of Taif rose enriched with warm spices and deep oud.',
    longDescription: 'Oud Rose pairs the queen of Taif rose with rich arabian oud — the classic oud and roses accord — warmed with amber and white musk to last for hours.',
    image: product3,
    sizes: ['30ml', '50ml'],
    notes: { top: ['Bergamot', 'Lychee'], heart: ['Taif Rose', 'Oud'], base: ['Amber', 'White Musk'] },
    gender: 'For Her',
  },
  {
    // Blue Oud — "blue oud"
    id: 'blue-oud',
    name: 'Blue Oud',
    slug: 'blue-oud',
    type: 'Eau de Parfum 100ml',
    price: 12500,
    badge: 'NEW',
    category: 'Perfumes',
    subtitle: 'Fresh Marine, Citrus & Oud',
    description: 'A fresh blue oud perfume balancing crisp marine and citrus notes with a smooth oud base.',
    longDescription: 'Blue Oud is a bright, versatile arabian oud for daily wear — cool marine and citrus top notes over a soft oud and ambergris heart. Clean, fresh and long-lasting.',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&q=75&fit=crop&w=900&h=900',
    sizes: ['50ml', '100ml'],
    notes: { top: ['Marine', 'Lemon', 'Mint'], heart: ['Lavender', 'Oud'], base: ['Ambergris', 'Musk'] },
    gender: 'For Him',
  },
  {
    // Tobacco Oud — "tobacco oud" (+80%)
    id: 'tobacco-oud',
    name: 'Tobacco Oud',
    slug: 'tobacco-oud',
    type: 'Eau de Parfum 100ml',
    price: 19800,
    badge: 'LIMITED',
    category: 'Perfumes',
    subtitle: 'Tobacco Leaf, Oud & Leather',
    description: 'A rich tobacco oud perfume of smoky tobacco leaf, black oud and warm leather.',
    longDescription: 'Tobacco Oud is the scent of Arabian nights — dark, seductive and unforgettable. Smoky tobacco leaf and black oud meet smoked leather, softened by warm amber and vanilla.',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&q=75&fit=crop&w=900&h=900',
    sizes: ['75ml', '100ml'],
    notes: { top: ['Black Pepper', 'Saffron'], heart: ['Tobacco', 'Black Oud', 'Leather'], base: ['Amber', 'Vanilla', 'Musk'] },
    isSpecialEdition: true,
    gender: 'For Him',
  },
  {
    // Arabian Oud Gift Set — "arabian oud"
    id: 'arabian-oud-gift-set',
    name: 'Arabian Oud Gift Set',
    slug: 'arabian-oud-gift-set',
    type: '3 Bottle Collection',
    price: 28000,
    badge: 'BEST SELLER',
    category: 'Gift Sets',
    subtitle: 'Royal, Black & Amber Oud Trio',
    description: 'A curated trio of our best arabian oud perfumes presented in premium packaging.',
    longDescription: 'Our best-selling arabian oud trio — Royal Oud, Black Oud and Amber Oud — presented in a hand-crafted wooden box. The perfect oud perfume gift for any occasion.',
    image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&q=75&fit=crop&w=900&h=900',
    sizes: ['3×30ml'],
    gender: 'Unisex',
  },
  {
    // Oud Attar — "oud attar" (pure oil, sampler size)
    id: 'oud-attar',
    name: 'Oud Attar',
    slug: 'oud-attar',
    type: 'Pure Oil 6ml',
    price: 1800,
    category: 'Testers',
    subtitle: 'Pure Cambodian Oud Oil',
    description: 'A concentrated oud attar — pure Cambodian oud oil, alcohol-free and long-lasting.',
    longDescription: 'Oud Attar is pure Cambodian oud oil aged for over a decade. No dilution, no fillers — one drop on the wrist lasts an entire day. The traditional way to wear arabian oud.',
    image: product4,
    sizes: ['3ml', '6ml'],
    notes: { base: ['Pure Cambodian Oud', 'Resin', 'Earth'] },
    isTester: true,
    gender: 'Unisex',
  },
];

// ─── Sample-size testers ────────────────────────────────────────
// Derived from the hero fragrances so the Testers page always mirrors the
// main catalog. Slugs are mirrored in the backend seeder (…-tester) so they
// remain purchasable through cart & checkout.
const TESTER_BASES = ['royal-oud', 'black-oud', 'white-oud', 'amber-oud', 'oud-rose', 'tobacco-oud'];

const testerVariants: Product[] = baseProducts
  .filter((p) => TESTER_BASES.includes(p.slug))
  .map((p) => ({
    ...p,
    id: `${p.slug}-tester`,
    name: `${p.name} Tester`,
    slug: `${p.slug}-tester`,
    type: 'Tester 3ml',
    price: Math.max(800, Math.round((p.price * 0.09) / 100) * 100),
    subtitle: `3ml Sample of ${p.name}`,
    description: `Sample-size tester of ${p.name} — try this arabian oud perfume before committing to a full bottle.`,
    badge: undefined,
    isSpecialEdition: false,
    isTester: true,
    sizes: ['3ml'],
  }));

export const products: Product[] = [...baseProducts, ...testerVariants];
