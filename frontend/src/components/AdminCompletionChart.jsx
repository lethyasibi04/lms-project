import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function AdminCompletionChart({ data }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-1">
        Course Completion Performance
      </h2>
      <p className="text-xs text-gray-500 mb-4">
        Average learner completion per course
      </p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <XAxis dataKey="_id" hide />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar
            dataKey="avgProgress"
            fill="#3b82f6"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
