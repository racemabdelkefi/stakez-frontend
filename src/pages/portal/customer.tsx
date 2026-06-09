import { useEffect, useState } from 'react';
import { MapPin, Phone, ShoppingBag, ClipboardList, Check, X, Clock, Store, Bike } from 'lucide-react';
import { api, apiError } from '../../lib/api';
import { useApi } from '../../lib/useApi';
import { useAuth } from '../../context/AuthContext';
import { GBP, ASSET } from '../../lib/constants';
import { Panel, Loading, ErrorNote, PageHeader, StatusBadge, EmptyState } from '../../components/portal/ui';
import { OrderBuilder, type CartLine } from '../../components/portal/OrderBuilder';
import type { Branch, MenuItem, Order } from '../../lib/types';

const BRANCH_PHOTO: Record<string, string> = {
  Manchester: ASSET.branchManchester,
  Leeds: ASSET.branchLeeds,
};
const branchPhoto = (name: string) => BRANCH_PHOTO[name] ?? ASSET.interior;

const SAVED_KEY = 'steakz_checkout';
interface SavedDetails {
  name: string;
  phone: string;
  address: string;
}

export function CustomerHome() {
  const { user } = useAuth();
  const branches = useApi<Branch[]>('/customer/branches');
  const [branch, setBranch] = useState<Branch | null>(null);
  const menu = useApi<MenuItem[]>(branch ? `/customer/branches/${branch.id}/menu` : null);

  const [type, setType] = useState<'TAKEAWAY' | 'DELIVERY'>('TAKEAWAY');
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [save, setSave] = useState(true);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState('');

  // Load saved checkout details for later use.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (raw) {
        const d = JSON.parse(raw) as SavedDetails;
        if (d.name) setName(d.name);
        if (d.phone) setPhone(d.phone);
        if (d.address) setAddress(d.address);
      }
    } catch {
      /* ignore */
    }
  }, []);

  async function place(lines: CartLine[]) {
    if (!branch) return;
    if (type === 'DELIVERY' && !address.trim()) {
      setError('Please enter a delivery address.');
      return;
    }
    setBusy(true);
    setError('');
    setDone('');
    try {
      if (save) {
        localStorage.setItem(SAVED_KEY, JSON.stringify({ name, phone, address } satisfies SavedDetails));
      }
      const body: Record<string, unknown> = { branchId: branch.id, type, items: lines };
      if (type === 'DELIVERY') {
        const parts = [name, phone, address, notes ? `Note: ${notes}` : ''].filter(Boolean);
        body.deliveryAddress = parts.join(' · ');
      }
      const res = await api.post<{ data: Order }>('/customer/orders', body);
      setDone(`Order #${res.data.data.id} placed — ${GBP.format(res.data.data.total)}. We'll get cooking! 🔥`);
    } catch (e) {
      setError(apiError(e));
    } finally {
      setBusy(false);
    }
  }

  if (branches.loading) return <Loading />;

  // ── Branch selection ─────────────────────────────────────────────
  if (!branch) {
    return (
      <div>
        <PageHeader title="Order Food" subtitle="Pick the branch you'd like to order from" />
        <div className="grid gap-6 sm:grid-cols-2">
          {(branches.data ?? []).map((b) => (
            <button
              key={b.id}
              onClick={() => setBranch(b)}
              className="group overflow-hidden rounded-3xl border border-char-900/8 bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={branchPhoto(b.name)} alt={b.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-char-950/80 to-transparent" />
                <h3 className="absolute bottom-4 left-5 font-display text-2xl font-bold text-cream-50">{b.name}</h3>
              </div>
              <div className="space-y-2 p-5">
                <p className="flex items-center gap-2 text-sm text-char-600"><MapPin size={15} className="text-steak-600" /> {b.address}</p>
                <p className="flex items-center gap-2 text-sm text-char-600"><Phone size={15} className="text-steak-600" /> {b.phone}</p>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-steak-600 px-4 py-2 text-sm font-semibold text-white">
                  <ShoppingBag size={15} /> Order from {b.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ── Ordering for the chosen branch ───────────────────────────────
  return (
    <div>
      <PageHeader title="Order Food" subtitle={`From Steakz ${branch.name}`} />

      {/* Selected branch banner with photo + details */}
      <div className="mb-6 flex flex-col gap-4 overflow-hidden rounded-3xl border border-char-900/8 bg-white shadow-sm sm:flex-row">
        <img src={branchPhoto(branch.name)} alt={branch.name} className="h-40 w-full object-cover sm:h-auto sm:w-56" />
        <div className="flex flex-1 flex-col justify-center gap-1.5 p-5">
          <h3 className="font-display text-2xl font-bold text-char-900">Steakz {branch.name}</h3>
          <p className="flex items-center gap-2 text-sm text-char-600"><MapPin size={15} className="text-steak-600" /> {branch.address}</p>
          <p className="flex items-center gap-2 text-sm text-char-600"><Phone size={15} className="text-steak-600" /> {branch.phone}</p>
          <p className="flex items-center gap-2 text-sm text-char-600"><Clock size={15} className="text-steak-600" /> Mon–Sun · 12pm–11pm</p>
          <button onClick={() => setBranch(null)} className="mt-1 w-fit text-sm font-semibold text-steak-600 hover:underline">
            ← Change branch
          </button>
        </div>
      </div>

      {error && <div className="mb-4"><ErrorNote message={error} /></div>}
      {done && <div className="mb-4 rounded-xl border border-fresh-600/30 bg-fresh-600/10 px-4 py-3 text-sm font-medium text-fresh-600">{done}</div>}

      {/* Fulfilment + details */}
      <Panel title="Your details" className="mb-6">
        <div className="mb-4 flex gap-2">
          {([['TAKEAWAY', Store], ['DELIVERY', Bike]] as const).map(([t, Icon]) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${type === t ? 'bg-char-900 text-cream-50' : 'bg-char-900/8 text-char-700'}`}
            >
              <Icon size={15} /> {t === 'TAKEAWAY' ? 'Collection' : 'Delivery'}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-char-700">Name</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-char-700">Phone</span>
            <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Contact number" />
          </label>
          {type === 'DELIVERY' && (
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-medium text-char-700">Delivery address</span>
              <input className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, city, postcode" />
            </label>
          )}
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-sm font-medium text-char-700">Notes (optional)</span>
            <input className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Allergies, cooking preference, etc." />
          </label>
        </div>
        <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-char-600">
          <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} className="accent-steak-600" />
          Save my details for next time
        </label>
      </Panel>

      {menu.loading ? <Loading /> : <OrderBuilder menu={menu.data ?? []} submitting={busy} onSubmit={place} cta={`Place ${type === 'DELIVERY' ? 'delivery' : 'collection'} order`} />}
    </div>
  );
}

export function CustomerOrders() {
  const orders = useApi<Order[]>('/customer/orders');
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState('');

  async function cancel(id: number) {
    setBusyId(id);
    setError('');
    try {
      await api.patch(`/customer/orders/${id}/cancel`);
      await orders.reload();
    } catch (e) {
      setError(apiError(e));
    } finally {
      setBusyId(null);
    }
  }

  if (orders.loading) return <Loading />;
  if (orders.error) return <ErrorNote message={orders.error} />;
  const list = orders.data ?? [];

  return (
    <div>
      <PageHeader title="My Orders" subtitle="Your order history" />
      {error && <div className="mb-4"><ErrorNote message={error} /></div>}
      {list.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No orders yet" hint="Place your first Steakz order!" />
      ) : (
        <div className="space-y-3">
          {list.map((o) => (
            <Panel key={o.id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold text-char-900">Order #{o.id}</p>
                  <p className="text-sm text-char-500">
                    {o.branch?.name} · {o.type.replace('_', ' ')} · {new Date(o.createdAt).toLocaleDateString('en-GB')}
                  </p>
                  <p className="mt-1 text-sm text-char-600">{o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl font-bold">{GBP.format(o.total)}</p>
                  <div className="mt-1 flex items-center justify-end gap-2">
                    <StatusBadge status={o.status} />
                    {o.status === 'PENDING' && (
                      <button
                        onClick={() => cancel(o.id)}
                        disabled={busyId === o.id}
                        className="inline-flex items-center gap-1 rounded-full border border-steak-600/30 px-3 py-1 text-xs font-semibold text-steak-700 transition-colors hover:bg-steak-600/10 disabled:opacity-50"
                      >
                        <X size={12} /> {busyId === o.id ? 'Cancelling…' : 'Cancel'}
                      </button>
                    )}
                    {(o.status === 'DELIVERED' || o.status === 'PAID') && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-fresh-600"><Check size={12} /> Complete</span>
                    )}
                  </div>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
