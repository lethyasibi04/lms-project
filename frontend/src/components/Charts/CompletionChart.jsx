import { Bar } from "react-chartjs-2";

export default function CompletionChart({ data }) {
  // Accept `data` in the shape: [{ label, value }]
  const chart = {
    labels: (data || []).map((d) => d.label),
    datasets: [
      {
        label: "Completion %",
        data: (data || []).map((d) => d.value),
        backgroundColor: "#2563eb",
      },
    ],
  };
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200" style={{ minHeight: 220 }}>
      <h3 className="text-sm font-semibold text-slate-900 mb-3">Course Completion</h3>
      {hasData ? (
        <Bar data={chart} />
      ) : (
        <div className="flex h-40 items-center justify-center text-sm text-slate-500">No completion data available</div>
      )}
    </div>
  );
}

