import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function UserActivityBarChart({ data }) {
  // Expect data as [{ label, value }]
  const chart = {
    labels: (data || []).map((d) => d.label),
    datasets: [
      {
        label: "Activities Completed",
        data: (data || []).map((d) => d.value),
        backgroundColor: "#6366f1",
      },
    ],
  };
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200" style={{ minHeight: 200 }}>
      {hasData ? (
        <Bar data={chart} />
      ) : (
        <div className="flex h-40 items-center justify-center text-sm text-slate-500">No activity data available</div>
      )}
    </div>
  );
}
