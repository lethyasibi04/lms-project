import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { course: "React", progress: 70 },
  { course: "Node", progress: 55 },
  { course: "MongoDB", progress: 82 }
];

const LearnerCharts = () => {
  return (
    <div style={{ background: "#ffffff", padding: "25px", borderRadius: "16px" }}>
      <h3 style={{ marginBottom: "20px" }}>Learning Progress</h3>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <XAxis dataKey="course" />
          <YAxis tickFormatter={(v) => `${v}%`} />
          <Tooltip formatter={(v) => `${v}%`} />
          <Line
            type="monotone"
            dataKey="progress"
            stroke="#2563eb"
            strokeWidth={3}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LearnerCharts;
