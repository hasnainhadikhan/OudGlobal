import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Trust bar */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-white/50 mb-1">Customer Service</p>
            <p className="text-sm font-medium">Sat–Thu · 10:00 – 22:00</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-white/50 mb-1">Secure Payment</p>
            <p className="text-sm font-medium">Encrypted checkout</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-white/50 mb-1">WhatsApp Us</p>
            <a href="https://wa.me/923001234567" className="text-sm font-medium hover:text-[color:var(--gold)] transition-colors">
              +92 300 123 4567
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div>
          <div className="font-display text-2xl font-normal tracking-[0.3em] uppercase mb-5">OUDGLOBAL</div>
          <p className="text-sm text-white/60 leading-7 max-w-xs">
            Premium Arabian oud perfumes — hand-blended and presented in superb packaging.
            Based in Karachi, Pakistan since 2018.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="text-white/50 hover:text-[color:var(--gold)] transition-colors"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"  className="text-white/50 hover:text-[color:var(--gold)] transition-colors"><Facebook size={18} /></a>
            <a href="#" aria-label="Twitter"   className="text-white/50 hover:text-[color:var(--gold)] transition-colors"><Twitter size={18} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.25em] uppercase font-semibold mb-5 text-white/60">Shop</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/collections" className="hover:text-white transition-colors">Collections</Link></li>
            <li><Link to="/new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link></li>
            <li><Link to="/special-edition" className="hover:text-white transition-colors">Special Edition</Link></li>
            <li><Link to="/testers" className="hover:text-white transition-colors">Testers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.25em] uppercase font-semibold mb-5 text-white/60">Account</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/account" className="hover:text-white transition-colors">My Account</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Bag</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.25em] uppercase font-semibold mb-5 text-white/60">Company</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.25em] uppercase font-semibold mb-5 text-white/60">Legal</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            <li><Link to="/shipping-returns" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© 2026 OudGlobal. All rights reserved.</p>
          <p>+92 300 123 4567 · Head Office: Karachi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
