import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-cream py-20">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <p className="text-[11px] tracking-[0.3em] uppercase text-black/50 mb-3">Join the House</p>
        <h3 className="font-display text-4xl md:text-5xl text-black mb-4">JOIN THE HOUSE</h3>
        <p className="text-sm text-muted mb-8">
          Be the first to know about new releases, limited editions, and private events.
        </p>
        {sent ? (
          <p className="text-sm font-semibold tracking-widest uppercase">Welcome to OudGlobal ✓</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              setSent(true);
              setEmail('');
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white border border-black/15 px-5 py-3.5 text-sm focus:outline-none focus:border-black"
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-3.5 text-[10px] uppercase tracking-widest hover:bg-[color:var(--gold)] hover:text-black transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
