import { useMemo, useState } from 'react';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { dishImage, GBP } from '../../lib/constants';
import { EmptyState } from './ui';
import type { MenuItem } from '../../lib/types';

export interface CartLine {
  menuItemId: number;
  quantity: number;
}

/** A menu grid + running cart. Calls onSubmit with the chosen lines. */
export function OrderBuilder({
  menu,
  submitting,
  onSubmit,
  cta = 'Place order',
  extra,
}: {
  menu: MenuItem[];
  submitting?: boolean;
  onSubmit: (lines: CartLine[]) => void;
  cta?: string;
  extra?: React.ReactNode;
}) {
  const [cart, setCart] = useState<Record<number, number>>({});
  const byId = useMemo(() => new Map(menu.map((m) => [m.id, m])), [menu]);

  function add(id: number) {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }
  function remove(id: number) {
    setCart((c) => {
      const n = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  }

  const lines = Object.entries(cart).map(([id, qty]) => ({ menuItemId: Number(id), quantity: qty }));
  const total = lines.reduce((s, l) => s + (byId.get(l.menuItemId)?.price ?? 0) * l.quantity, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-4 sm:grid-cols-2">
        {menu.map((m) => (
          <div key={m.id} className="overflow-hidden rounded-2xl border border-char-900/8 bg-white shadow-sm">
            <div className="flex">
              <img src={dishImage(m.image)} alt={m.name} className="h-24 w-24 shrink-0 object-cover" />
              <div className="flex flex-1 flex-col p-3">
                <p className="font-display font-semibold text-char-900">{m.name}</p>
                <p className="line-clamp-2 text-xs text-char-500">{m.description}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="font-semibold text-steak-600">{GBP.format(m.price)}</span>
                  <div className="flex items-center gap-2">
                    {cart[m.id] ? (
                      <>
                        <button onClick={() => remove(m.id)} className="grid h-7 w-7 place-items-center rounded-full bg-char-900/8 hover:bg-char-900/15">
                          <Minus size={14} />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">{cart[m.id]}</span>
                      </>
                    ) : null}
                    <button onClick={() => add(m.id)} className="grid h-7 w-7 place-items-center rounded-full bg-steak-600 text-white hover:bg-steak-500">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-2xl border border-char-900/8 bg-white p-5 shadow-sm lg:sticky lg:top-24">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-char-900">
          <ShoppingCart size={18} /> Your order
        </h3>
        {lines.length === 0 ? (
          <div className="mt-4">
            <EmptyState icon={ShoppingCart} title="Cart is empty" hint="Add items from the menu." />
          </div>
        ) : (
          <>
            <div className="mt-4 space-y-2.5">
              {lines.map((l) => {
                const m = byId.get(l.menuItemId)!;
                return (
                  <div key={l.menuItemId} className="flex items-center justify-between text-sm">
                    <span className="text-char-700">
                      {l.quantity}× {m.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{GBP.format(m.price * l.quantity)}</span>
                      <button onClick={() => remove(l.menuItemId)} className="text-char-400 hover:text-steak-600">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-char-900/8 pt-3">
              <span className="font-medium text-char-600">Total</span>
              <span className="font-display text-xl font-bold text-char-900">{GBP.format(total)}</span>
            </div>
          </>
        )}
        {extra}
        <button
          disabled={lines.length === 0 || submitting}
          onClick={() => onSubmit(lines)}
          className="mt-4 w-full rounded-xl bg-steak-600 py-3 font-semibold text-white transition-colors hover:bg-steak-500 disabled:opacity-50"
        >
          {submitting ? 'Placing…' : cta}
        </button>
      </aside>
    </div>
  );
}
