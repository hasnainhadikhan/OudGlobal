import { Link, NavLink } from 'react-router-dom';
import { Heart, ShoppingBag, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { useShop } from '../lib/shop-context';
import { useAuth } from '../lib/auth-context';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'Special Edition', href: '/special-edition', badge: 'NEW' },
  { label: 'New Arrivals', href: '/new-arrivals', badge: 'NEW' },
  { label: "Tester's", href: '/testers' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { cartCount, wishlist } = useShop();
  const { isAuthed } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-black/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 -ml-2 text-black"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Logo */}
        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 font-anton text-xl tracking-[0.15em] uppercase text-black"
        >
          OUDGLOBAL
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  isActive ? 'text-black font-semibold' : 'text-black/60 hover:text-black'
                }`
              }
            >
              {item.label}
              {item.badge && (
                <span className="bg-red-600 text-white text-[8px] font-bold tracking-wider px-1.5 py-0.5 leading-none">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-1">
          <Link
            to={isAuthed ? '/account' : '/login'}
            className="p-2 text-black hover:text-gold transition-colors"
            aria-label={isAuthed ? 'Account' : 'Sign in'}
          >
            <User size={20} />
          </Link>
          <Link to="/wishlist" className="relative p-2 text-black hover:text-gold transition-colors" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-black text-white text-[9px] font-bold grid place-items-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative p-2 text-black hover:text-gold transition-colors" aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-black text-white text-[9px] font-bold grid place-items-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {open && (
        <div className="md:hidden border-t border-black/10 bg-white">
          <nav className="flex flex-col px-6 py-4 gap-5">
            <NavLink
              to="/"
              className={({ isActive }) => `text-[11px] uppercase tracking-[0.2em] ${isActive ? 'text-black font-semibold' : 'text-black/60'}`}
              onClick={() => setOpen(false)}
            >
              Home
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `text-[11px] uppercase tracking-[0.2em] ${isActive ? 'text-black font-semibold' : 'text-black/60'}`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
