import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const defaultData = [
  { week: "Week 1", progress: 40 },
  { week: "Week 2", progress: 55 },
  { week: "Week 3", progress: 65 },
  { week: "Week 4", progress: 72 }
];

const UserProgressLineChart = ({ data }) => {
  const chartData = Array.isArray(data) && data.length ? data : defaultData;

  return (
    <div style={{ height: 280 }}>
      <h3>Weekly Progress Analysis</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="progress" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserProgressLineChart;
