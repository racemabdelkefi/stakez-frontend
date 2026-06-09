import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { Logo } from '../ui/Logo';

const SOCIAL_PATHS: Record<string, string> = {
  instagram:
    'M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm0 2h10c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3zm5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm5-2.5a1 1 0 100 2 1 1 0 000-2z',
  facebook: 'M13 22v-8h2.7l.4-3H13V9.1c0-.9.3-1.5 1.6-1.5H16V5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.7 1.4-3.7 3.9V11H7.5v3H10v8h3z',
  x: 'M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2 2h6.6l4.5 6.7L18.9 2zm-1.1 18h1.8L7.3 4H5.4l12.4 16z',
};

function Social({ name }: { name: keyof typeof SOCIAL_PATHS }) {
  return (
    <a
      href="#"
      aria-label={name}
      className="grid h-9 w-9 place-items-center rounded-full border border-cream-100/15 transition-colors hover:border-gold-500 hover:text-gold-400"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
        <path d={SOCIAL_PATHS[name]} />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-char-950 text-cream-100/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Britain's home of flame-grilled, dry-aged perfection. Crafted with fire, served with soul.
          </p>
          <div className="mt-5 flex gap-3">
            <Social name="instagram" />
            <Social name="facebook" />
            <Social name="x" />
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-cream-50">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#menu" className="hover:text-gold-400">Our Menu</a></li>
            <li><a href="#craft" className="hover:text-gold-400">The Craft</a></li>
            <li><a href="#locations" className="hover:text-gold-400">Locations</a></li>
            <li><Link to="/register" className="hover:text-gold-400">Order Online</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-cream-50">Team</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/login" className="hover:text-gold-400">Staff Portal</Link></li>
            <li><Link to="/login" className="hover:text-gold-400">Manager Login</Link></li>
            <li><a href="#" className="hover:text-gold-400">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg text-cream-50">Visit Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-500" />
              <span>12 Spinningfields, Manchester M3 3EB</span>
            </li>
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-500" />
              <span>8 Greek Street, Leeds LS1 5RW</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold-500" />
              <span>+44 161 555 0101</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Steakz Restaurant Group. All rights reserved.</p>
          <p>Crafted with fire 🔥 · MIS Portal v1.0</p>
        </div>
      </div>
    </footer>
  );
}
