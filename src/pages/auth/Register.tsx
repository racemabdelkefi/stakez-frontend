import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { apiError } from '../../lib/api';
import { ASSET } from '../../lib/constants';
import { Logo } from '../../components/ui/Logo';

export default function Register() {
  const { register, user } = useAuth();
  const navigate = useNavigate();
  if (user) return <Navigate to="/portal" replace />;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(email, password, name);
      navigate('/portal');
    } catch (err) {
      setError(apiError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Image side */}
      <div className="relative hidden lg:block lg:w-[54%]">
        <img src={ASSET.hero} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-char-950/90 via-char-950/30 to-char-950/40" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute bottom-14 left-12 right-12 text-cream-50"
        >
          <h2 className="font-display text-4xl font-bold leading-tight">
            Join the table. <span className="text-gradient-gold italic">Skip the queue.</span>
          </h2>
          <p className="mt-3 max-w-md text-cream-100/80">
            Order flame-grilled perfection for collection or delivery — straight from your nearest branch.
          </p>
        </motion.div>
      </div>

      {/* Form side */}
      <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-12 lg:w-[46%]">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center justify-between">
            <Logo />
            <Link to="/" className="flex items-center gap-1.5 text-sm text-char-500 hover:text-steak-600">
              <ArrowLeft size={15} /> Home
            </Link>
          </div>

          <h1 className="font-display text-4xl font-bold text-char-900">Create your account</h1>
          <p className="mt-2 text-char-600">It takes less than a minute.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-char-800">Full name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Smith" className="input" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-char-800">Email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-char-800">Password</span>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" className="input" />
            </label>

            {error && (
              <p className="rounded-xl bg-steak-600/10 px-4 py-3 text-sm font-medium text-steak-700">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-steak-600 py-3.5 font-semibold text-white shadow-lg shadow-steak-600/30 transition-all hover:bg-steak-500 disabled:opacity-60"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Flame size={18} />}
              {loading ? 'Creating…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-char-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-steak-600 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
