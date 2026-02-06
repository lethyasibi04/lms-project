import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const sampleData = [
  { week: "Week 1", activity: 40 },
  { week: "Week 2", activity: 55 },
  { week: "Week 3", activity: 65 },
  { week: "Week 4", activity: 78 }
];

const UserActivityChart = ({ data = sampleData, height = 260 }) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <XAxis dataKey="week" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="activity" stroke="#2563eb" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default UserActivityChart;
