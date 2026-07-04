import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/auth-context';

const inputCls =
  'w-full border border-black/20 px-4 py-3 text-sm outline-none focus:border-black transition-colors';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/account';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <h1 className="font-display text-4xl font-normal uppercase mb-2 text-center">Sign In</h1>
      <p className="text-sm text-muted text-center mb-10">Welcome back to OudGlobal.</p>

      {error && (
        <p className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 mb-6">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.2em] mb-2">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputCls}
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white text-[11px] uppercase tracking-[0.3em] py-4 hover:bg-[color:var(--gold)] hover:text-black transition-colors disabled:opacity-50"
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="text-sm text-muted text-center mt-8">
        Don't have an account?{' '}
        <Link to="/register" state={{ from }} className="text-black underline hover:text-[color:var(--gold)]">
          Create one
        </Link>
      </p>
    </div>
  );
}
