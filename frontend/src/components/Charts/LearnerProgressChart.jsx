import { Line } from "react-chartjs-2";

export default function LearnerProgressChart() {
  const data = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Learning Progress %",
        data: [20, 45, 65, 72],
        borderColor: "#16a34a",
        backgroundColor: "rgba(22,163,74,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return <Line data={data} />;
}
