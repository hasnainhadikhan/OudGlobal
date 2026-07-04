import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { Product } from './products';
import { products as staticProducts } from './products';
import { useAuth } from './auth-context';
import { cartApi } from './api';

export type CartItem = {
  product: Product;
  qty: number;
  size: string;
};

interface ShopContextType {
  cart: CartItem[];
  addToCart: (product: Product, size?: string) => void;
  removeFromCart: (slug: string, size: string) => void;
  updateQty: (slug: string, size: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: ReactNode }) {
  const { isAuthed } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // When a user logs in, merge the guest cart into their persisted server cart,
  // then hydrate local state from the server (server becomes source of truth).
  useEffect(() => {
    if (!isAuthed) return;
    let cancelled = false;

    (async () => {
      try {
        // Push any guest-cart items to the server first
        await Promise.all(
          cart.map((i) =>
            cartApi.add({ product: i.product.slug, size: i.size, qty: i.qty })
          )
        );
        const { cart: serverCart } = await cartApi.get();
        if (cancelled) return;
        const hydrated: CartItem[] = serverCart
          .map((i) => {
            const product = staticProducts.find((p) => p.slug === i.product?.slug);
            return product ? { product, size: i.size ?? '', qty: i.qty } : null;
          })
          .filter((i): i is CartItem => i !== null);
        setCart(hydrated);
      } catch {
        // Offline / not seeded — keep the local guest cart as-is
      }
    })();

    return () => {
      cancelled = true;
    };
    // Run once per auth transition (intentionally not depending on `cart`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthed]);

  const addToCart = (product: Product, size = product.sizes?.[0] ?? '') => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.slug === product.slug && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.slug === product.slug && i.size === size ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1, size }];
    });
    if (isAuthed) cartApi.add({ product: product.slug, size, qty: 1 }).catch(() => {});
  };

  const removeFromCart = (slug: string, size: string) => {
    setCart((prev) => prev.filter((i) => !(i.product.slug === slug && i.size === size)));
    if (isAuthed) cartApi.remove({ product: slug, size }).catch(() => {});
  };

  const updateQty = (slug: string, size: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(slug, size);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.slug === slug && i.size === size ? { ...i, qty } : i))
    );
    if (isAuthed) cartApi.update({ product: slug, size, qty }).catch(() => {});
  };

  const clearCart = () => {
    setCart([]);
    if (isAuthed) cartApi.clear().catch(() => {});
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  const toggleWishlist = (slug: string) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <ShopContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal, wishlist, toggleWishlist }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
