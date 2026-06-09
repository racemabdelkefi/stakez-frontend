import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'dark' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap';

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

const variants: Record<Variant, string> = {
  primary:
    'bg-steak-600 text-white hover:bg-steak-500 shadow-lg shadow-steak-600/30 hover:shadow-xl hover:shadow-steak-500/40 hover:-translate-y-0.5',
  gold: 'bg-gold-500 text-char-950 hover:bg-gold-400 shadow-lg shadow-gold-500/30 hover:-translate-y-0.5',
  outline: 'border border-current text-current hover:bg-current/10',
  dark: 'bg-char-900 text-cream-50 hover:bg-char-800 shadow-lg hover:-translate-y-0.5',
  ghost: 'text-char-700 hover:text-steak-600',
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  to?: string;
  href?: string;
}

export function Button({ children, variant = 'primary', size = 'md', to, href, className = '', ...rest }: Props) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
