import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

const LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Craft', href: '#craft' },
  { label: 'Locations', href: '#locations' },
  { label: 'Experience', href: '#experience' },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-char-900/10 bg-cream-50/85 py-3 backdrop-blur-xl'
          : 'border-b border-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <Logo light={!scrolled} />

        <div className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-steak-500 ${
                scrolled ? 'text-char-700' : 'text-cream-100'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Button to="/portal" variant={scrolled ? 'dark' : 'gold'} size="sm">
              <UtensilsCrossed size={16} /> My Portal
            </Button>
          ) : (
            <>
              <Link
                to="/login"
                className={`text-sm font-semibold transition-colors hover:text-steak-500 ${
                  scrolled ? 'text-char-800' : 'text-cream-50'
                }`}
              >
                Sign in
              </Link>
              <Button to="/register" variant="primary" size="sm">
                Order Online
              </Button>
            </>
          )}
        </div>

        <button
          className={`md:hidden ${scrolled ? 'text-char-900' : 'text-cream-50'}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="mx-4 mt-3 rounded-2xl border border-char-900/10 bg-cream-50 p-5 shadow-2xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 font-medium text-char-800"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-3 flex gap-3 border-t border-char-900/10 pt-4">
            <Button to={user ? '/portal' : '/login'} variant="dark" size="sm" className="flex-1">
              {user ? 'My Portal' : 'Sign in'}
            </Button>
            {!user && (
              <Button to="/register" variant="primary" size="sm" className="flex-1">
                Order
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
