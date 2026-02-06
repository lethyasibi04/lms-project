import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList
} from "recharts";

// Accept `data` as a prop so callers can provide tailored metrics.
// Defaults are safe, but components should pass real numbers when available.
const defaultData = [
  { name: "Overall Completion", value: 72 },
  { name: "On-time Completion", value: 64 },
  { name: "Avg Quiz Score", value: 78 }
];

const CompletionBarChart = ({ data = defaultData, height = 320, barColor = "#16a34a" }) => {
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 12, right: 20, left: 12, bottom: 12 }}
        >
          <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
          <YAxis type="category" dataKey="name" width={160} />
          <Tooltip formatter={(v) => `${v}%`} />

          <Bar dataKey="value" fill={barColor} radius={[8, 8, 8, 8]}>
            <LabelList dataKey="value" position="right" formatter={(v) => `${v}%`} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CompletionBarChart;
