import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const STEAK = '#b91c1c';
const PIE_COLORS = ['#b91c1c', '#a16207', '#15803d', '#2563eb', '#7c3aed', '#0891b2', '#57534e', '#dc2626'];

export function RevenueBarChart({ data }: { data: { branch: string; revenue: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e7e2dd" vertical={false} />
        <XAxis dataKey="branch" tick={{ fontSize: 12, fill: '#57534e' }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 12, fill: '#57534e' }} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={(value) => [`£${Number(value).toFixed(2)}`, 'Revenue']}
          contentStyle={{ borderRadius: 12, border: '1px solid #e7e2dd', fontSize: 13 }}
        />
        <Bar dataKey="revenue" fill={STEAK} radius={[8, 8, 0, 0]} maxBarSize={64} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function StatusPieChart({ data }: { data: { name: string; value: number }[] }) {
  if (data.length === 0) return <p className="py-10 text-center text-sm text-char-500">No orders yet.</p>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
          {data.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e7e2dd', fontSize: 13 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
