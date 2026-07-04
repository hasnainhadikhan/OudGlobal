import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth-context';

const inputCls =
  'w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-black transition-colors';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/account';

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone || undefined,
      });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <h1 className="font-display text-4xl font-normal uppercase mb-2 text-center">Create Account</h1>
      <p className="text-sm text-muted text-center mb-10">Join the OudGlobal house.</p>

      {error && (
        <p className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 mb-6">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Full Name</label>
          <input type="text" required value={form.name} onChange={update('name')} className={inputCls} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Email</label>
          <input type="email" required value={form.email} onChange={update('email')} className={inputCls} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Phone (optional)</label>
          <input type="tel" value={form.phone} onChange={update('phone')} className={inputCls} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={update('password')}
            className={inputCls}
            placeholder="At least 6 characters"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white text-[11px] uppercase tracking-[0.3em] py-4 hover:bg-[color:var(--gold)] hover:text-black transition-colors disabled:opacity-50"
        >
          {loading ? 'Creating…' : 'Create Account'}
        </button>
      </form>

      <p className="text-sm text-muted text-center mt-8">
        Already have an account?{' '}
        <Link to="/login" state={{ from }} className="text-black underline hover:text-[color:var(--gold)]">
          Sign in
        </Link>
      </p>
    </div>
  );
}
