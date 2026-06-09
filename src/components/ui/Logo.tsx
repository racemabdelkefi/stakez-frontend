import { Link } from 'react-router-dom';
import { ASSET } from '../../lib/constants';

export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`}>
      <img
        src={ASSET.logo}
        alt="Steakz"
        className="h-9 w-9 object-contain transition-transform duration-300 group-hover:rotate-6"
      />
      <span
        className={`font-display text-2xl font-extrabold tracking-tight ${
          light ? 'text-cream-50' : 'text-char-900'
        }`}
      >
        Steak<span className="text-steak-600">z</span>
      </span>
    </Link>
  );
}
