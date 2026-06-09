import type { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { OrderStatus } from '../../lib/types';

export function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  accent = 'steak',
}: {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  sub?: string;
  accent?: 'steak' | 'gold' | 'fresh' | 'char';
}) {
  const accents: Record<string, string> = {
    steak: 'bg-steak-600/10 text-steak-600',
    gold: 'bg-gold-500/15 text-gold-600',
    fresh: 'bg-fresh-600/10 text-fresh-600',
    char: 'bg-char-900/10 text-char-800',
  };
  return (
    <div className="rounded-2xl border border-char-900/8 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-char-500">{label}</span>
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${accents[accent]}`}>
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-char-900">{value}</p>
      {sub && <p className="mt-1 text-xs text-char-500">{sub}</p>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className = '',
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-char-900/8 bg-white shadow-sm ${className}`}>
      {(title || action) && (
        <header className="flex items-center justify-between border-b border-char-900/8 px-5 py-4">
          {title && <h3 className="font-display text-lg font-semibold text-char-900">{title}</h3>}
          {action}
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-700',
  PREPARING: 'bg-blue-100 text-blue-700',
  READY: 'bg-fresh-600/15 text-fresh-600',
  SERVED: 'bg-teal-100 text-teal-700',
  PAID: 'bg-emerald-100 text-emerald-700',
  OUT_FOR_DELIVERY: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-char-900/10 text-char-700',
  CANCELLED: 'bg-steak-600/10 text-steak-700',
  ASSIGNED: 'bg-amber-100 text-amber-700',
};

export function StatusBadge({ status }: { status: OrderStatus | string }) {
  const style = STATUS_STYLES[status] ?? 'bg-char-900/10 text-char-700';
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}>
      {String(status).replace(/_/g, ' ')}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, hint }: { icon: LucideIcon; title: string; hint?: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-char-900/15 bg-cream-50 px-6 py-12 text-center">
      <Icon className="text-char-400" size={32} />
      <p className="mt-3 font-display text-lg text-char-800">{title}</p>
      {hint && <p className="mt-1 max-w-sm text-sm text-char-500">{hint}</p>}
    </div>
  );
}

export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-char-500">
      <Loader2 className="animate-spin" size={20} /> {label}
    </div>
  );
}

export function ErrorNote({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-steak-600/20 bg-steak-600/5 px-4 py-3 text-sm font-medium text-steak-700">
      {message}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl font-bold text-char-900">{title}</h1>
        {subtitle && <p className="mt-1 text-char-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
