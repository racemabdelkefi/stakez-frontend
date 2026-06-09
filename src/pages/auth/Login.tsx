import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiError } from '../../lib/api';
import { ASSET } from '../../lib/constants';
import { Logo } from '../../components/ui/Logo';

const STAFF_PW = 'Steakz@123';
const branchAccounts = (slug: string) => [
  { role: 'Manager', email: `manager.${slug}@steakz.co.uk`, pw: STAFF_PW },
  { role: 'Chef', email: `chef.${slug}@steakz.co.uk`, pw: STAFF_PW },
  { role: 'Cashier', email: `cashier.${slug}@steakz.co.uk`, pw: STAFF_PW },
  { role: 'Waiter', email: `waiter.${slug}@steakz.co.uk`, pw: STAFF_PW },
  { role: 'Driver', email: `driver.${slug}@steakz.co.uk`, pw: STAFF_PW },
];

const DEMO_GROUPS = [
  {
    group: 'Global',
    accounts: [
      { role: 'Admin', email: 'admin@steakz.co.uk', pw: 'Admin@12345' },
      { role: 'HQ Manager', email: 'hq@steakz.co.uk', pw: STAFF_PW },
      { role: 'Customer', email: 'alice@example.com', pw: 'Customer@123' },
    ],
  },
  { group: 'Manchester', accounts: branchAccounts('manchester') },
  { group: 'Leeds', accounts: branchAccounts('leeds') },
];

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  if (user) return <Navigate to="/portal" replace />;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/portal');
    } catch (err) {
      setError(apiError(err));
    } finally {
      setLoading(false);
    }
  }

  function quickFill(d: { email: string; pw: string }) {
    setEmail(d.email);
    setPassword(d.pw);
  }

  return (
    <div className="flex min-h-screen">
      {/* Form side */}
      <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-12 lg:w-[46%]">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Logo />
            <Link to="/" className="flex items-center gap-1.5 text-sm text-char-500 hover:text-steak-600">
              <ArrowLeft size={15} /> Home
            </Link>
          </div>

          <h1 className="font-display text-4xl font-bold text-char-900">Welcome back</h1>
          <p className="mt-2 text-char-600">Sign in to your Steakz portal.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <Field label="Email">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@steakz.co.uk"
                className="input"
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input"
              />
            </Field>

            {error && (
              <p className="rounded-xl bg-steak-600/10 px-4 py-3 text-sm font-medium text-steak-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-steak-600 py-3.5 font-semibold text-white shadow-lg shadow-steak-600/30 transition-all hover:bg-steak-500 disabled:opacity-60"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Flame size={18} />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-char-600">
            New here?{' '}
            <Link to="/register" className="font-semibold text-steak-600 hover:underline">
              Create an account
            </Link>
          </p>

          {/* Demo accounts for quick evaluation — one per role, both branches */}
          <div className="mt-8 rounded-2xl border border-char-900/10 bg-cream-100/60 p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-char-500">Demo accounts — tap to fill</p>
            <div className="space-y-3">
              {DEMO_GROUPS.map((g) => (
                <div key={g.group}>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-char-400">{g.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {g.accounts.map((d) => (
                      <button
                        key={d.email}
                        onClick={() => quickFill(d)}
                        className="rounded-full border border-char-900/10 bg-white px-3 py-1.5 text-xs font-medium text-char-700 transition-colors hover:border-steak-500 hover:text-steak-600"
                      >
                        {d.role}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Image side */}
      <div className="relative hidden lg:block lg:w-[54%]">
        <img src={ASSET.interior} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-char-950/90 via-char-950/30 to-char-950/40" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute bottom-14 left-12 right-12 text-cream-50"
        >
          <h2 className="font-display text-4xl font-bold leading-tight">
            Run your branch. <span className="text-gradient-gold italic">Master the fire.</span>
          </h2>
          <p className="mt-3 max-w-md text-cream-100/80">
            One portal for every role — from the kitchen pass to chain-wide analytics.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-char-800">{label}</span>
      {children}
    </label>
  );
}
