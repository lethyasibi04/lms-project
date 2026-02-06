import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList
} from "recharts";

// Accept `data` as prop in the shape: [{ role, count }]
const UsersByRoleChart = ({ data = [{ role: "Admin", count: 3 }, { role: "Trainer", count: 12 }, { role: "Learner", count: 420 }], height = 300 }) => {
  const safeData = Array.isArray(data) ? data.slice() : [];

  // compute totals and percentages for labels
  const total = safeData.reduce((s, it) => s + (Number(it.count) || 0), 0);
  const enriched = safeData.map((it) => {
    const count = Number(it.count) || 0;
    const pct = total > 0 ? Math.round((count / total) * 1000) / 10 : 0; // one decimal
    return { ...it, count, percent: pct, percentLabel: `${pct}%` };
  });

  if (enriched.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200" style={{ minHeight: height }}>
        <div className="flex h-full flex-col items-center justify-center text-sm text-slate-500">
          <div>No role distribution data</div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200" style={{ minHeight: height }}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-slate-900">Users by Role</h4>
        <div className="text-xs text-slate-500">Total: <span className="font-medium text-slate-700">{total}</span></div>
      </div>

      <div style={{ width: "100%", height: height - 56 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={enriched} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="role" tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
            <Tooltip formatter={(value, name, props) => {
              if (name === 'count') return [value, 'Users'];
              return [value, name];
            }} />
            <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]}>
              <LabelList dataKey="percentLabel" position="top" style={{ fill: '#0f172a', fontSize: 12 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UsersByRoleChart;
