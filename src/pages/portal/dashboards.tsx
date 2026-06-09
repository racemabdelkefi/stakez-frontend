import { Building2, Users, PoundSterling, ClipboardList, TrendingUp, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../lib/useApi';
import { GBP } from '../../lib/constants';
import { StatCard, Panel, Loading, ErrorNote, PageHeader, StatusBadge } from '../../components/portal/ui';
import { RevenueBarChart, StatusPieChart } from '../../components/portal/Charts';
import type { ChainReport, BranchReport, Order, User } from '../../lib/types';

function statusData(orders: Order[]) {
  const counts = new Map<string, number>();
  orders.forEach((o) => counts.set(o.status, (counts.get(o.status) ?? 0) + 1));
  return [...counts.entries()].map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }));
}

function RecentOrders({ orders }: { orders: Order[] }) {
  return (
    <Panel title="Recent orders">
      {orders.length === 0 ? (
        <p className="py-6 text-center text-sm text-char-500">No orders yet.</p>
      ) : (
        <div className="divide-y divide-char-900/5">
          {orders.slice(0, 6).map((o) => (
            <div key={o.id} className="flex items-center justify-between py-2.5">
              <div>
                <p className="font-medium text-char-800">
                  #{o.id} · {o.branch?.name ?? '—'}
                </p>
                <p className="text-xs text-char-500">
                  {o.items.length} item{o.items.length !== 1 ? 's' : ''} · {o.type.replace('_', ' ')}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display font-semibold text-char-900">{GBP.format(o.total)}</span>
                <StatusBadge status={o.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

export function AdminHome() {
  const { user } = useAuth();
  const chain = useApi<ChainReport>('/hq/reports/chain');
  const users = useApi<User[]>('/admin/users');
  const orders = useApi<Order[]>('/hq/orders');

  if (chain.loading) return <Loading />;
  if (chain.error) return <ErrorNote message={chain.error} />;
  const c = chain.data!;

  return (
    <div>
      <PageHeader title={`Welcome back, ${user?.name.split(' ')[0]}`} subtitle="Chain-wide control centre" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Building2} label="Branches" value={c.branchCount} accent="gold" />
        <StatCard icon={Users} label="Users" value={users.data?.length ?? '—'} accent="char" />
        <StatCard icon={PoundSterling} label="Chain Revenue" value={GBP.format(c.totals.revenue)} accent="steak" />
        <StatCard icon={ClipboardList} label="Total Orders" value={c.totals.orders} accent="fresh" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Revenue by branch">
          <RevenueBarChart data={c.perBranch} />
        </Panel>
        <Panel title="Orders by status">
          <StatusPieChart data={statusData(orders.data ?? [])} />
        </Panel>
      </div>
      <div className="mt-6">
        <RecentOrders orders={orders.data ?? []} />
      </div>
    </div>
  );
}

export function HQHome() {
  const chain = useApi<ChainReport>('/hq/reports/chain');
  const orders = useApi<Order[]>('/hq/orders');

  if (chain.loading) return <Loading />;
  if (chain.error) return <ErrorNote message={chain.error} />;
  const c = chain.data!;

  return (
    <div>
      <PageHeader title="Chain Analytics" subtitle="Performance across every Steakz branch" />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={PoundSterling} label="Total Revenue" value={GBP.format(c.totals.revenue)} accent="steak" />
        <StatCard icon={ClipboardList} label="Total Orders" value={c.totals.orders} accent="gold" />
        <StatCard icon={TrendingUp} label="Avg / Branch" value={GBP.format(c.totals.revenue / Math.max(1, c.branchCount))} accent="fresh" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Revenue by branch">
          <RevenueBarChart data={c.perBranch} />
        </Panel>
        <Panel title="Orders by status">
          <StatusPieChart data={statusData(orders.data ?? [])} />
        </Panel>
      </div>

      <div className="mt-6">
        <Panel title="Branch breakdown">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-char-900/8 text-left text-char-500">
                  <th className="pb-2 font-medium">Branch</th>
                  <th className="pb-2 font-medium">Orders</th>
                  <th className="pb-2 font-medium">Staff</th>
                  <th className="pb-2 text-right font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-char-900/5">
                {c.perBranch.map((b) => (
                  <tr key={b.branchId}>
                    <td className="py-2.5 font-medium text-char-800">{b.branch}</td>
                    <td className="py-2.5">{b.orders}</td>
                    <td className="py-2.5">{b.staff}</td>
                    <td className="py-2.5 text-right font-semibold text-char-900">{GBP.format(b.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function BranchHome() {
  const { user } = useAuth();
  const report = useApi<BranchReport>('/branch/report');
  const orders = useApi<Order[]>('/branch/orders');

  if (report.loading) return <Loading />;
  if (report.error) return <ErrorNote message={report.error} />;
  const r = report.data!;
  const pending = (orders.data ?? []).filter((o) => ['PENDING', 'PREPARING', 'READY'].includes(o.status)).length;

  return (
    <div>
      <PageHeader title="Branch Dashboard" subtitle={`${user?.name} · live performance`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={ClipboardList} label="Total Orders" value={r.totalOrders} accent="gold" />
        <StatCard icon={PoundSterling} label="Revenue" value={GBP.format(r.totalRevenue)} accent="steak" />
        <StatCard icon={TrendingUp} label="Active Now" value={pending} accent="fresh" />
        <StatCard icon={Star} label="Top Seller" value={r.topItems[0]?.name ?? '—'} accent="char" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Orders by status">
          <StatusPieChart data={r.ordersByStatus.map((s) => ({ name: s.status.replace(/_/g, ' '), value: s.count }))} />
        </Panel>
        <Panel title="Top sellers">
          {r.topItems.length === 0 ? (
            <p className="py-6 text-center text-sm text-char-500">No sales yet.</p>
          ) : (
            <div className="space-y-3">
              {r.topItems.map((t, i) => (
                <div key={t.name} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-gold-500/15 text-sm font-bold text-gold-600">
                    {i + 1}
                  </span>
                  <span className="flex-1 font-medium text-char-800">{t.name}</span>
                  <span className="text-sm text-char-500">{t.quantity} sold</span>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
      <div className="mt-6">
        <RecentOrders orders={orders.data ?? []} />
      </div>
    </div>
  );
}
